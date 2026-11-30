package com.cartnova.backend.service;

import com.cartnova.backend.dto.order.CheckoutRequest;
import com.cartnova.backend.dto.order.OrderResponse;
import com.cartnova.backend.dto.order.TrackingResponse;
import com.cartnova.backend.dto.order.UpdateOrderStatusRequest;
import com.cartnova.backend.entity.Address;
import com.cartnova.backend.entity.Cart;
import com.cartnova.backend.entity.CartItem;
import com.cartnova.backend.entity.Order;
import com.cartnova.backend.entity.OrderItem;
import com.cartnova.backend.entity.OrderStatus;
import com.cartnova.backend.entity.PaymentMethod;
import com.cartnova.backend.entity.PaymentStatus;
import com.cartnova.backend.entity.Product;
import com.cartnova.backend.entity.Role;
import com.cartnova.backend.entity.User;
import com.cartnova.backend.exception.ApiException;
import com.cartnova.backend.repository.OrderRepository;
import com.cartnova.backend.repository.ProductRepository;
import com.cartnova.backend.repository.UserRepository;
import com.cartnova.backend.security.UserPrincipal;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
public class OrderService {

    private static final List<OrderStatus> FLOW = List.of(
            OrderStatus.PLACED,
            OrderStatus.CONFIRMED,
            OrderStatus.PACKED,
            OrderStatus.SHIPPED,
            OrderStatus.OUT_FOR_DELIVERY,
            OrderStatus.DELIVERED
    );

    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final AddressService addressService;
    private final CartService cartService;

    public OrderService(
            OrderRepository orderRepository,
            ProductRepository productRepository,
            UserRepository userRepository,
            AddressService addressService,
            CartService cartService
    ) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
        this.addressService = addressService;
        this.cartService = cartService;
    }

    @Transactional
    public OrderResponse checkout(Long userId, CheckoutRequest request) {
        if (request.paymentMethod() == PaymentMethod.ONLINE) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Online payments are not available yet");
        }

        Address address = addressService.owned(userId, request.addressId());
        Cart cart = cartService.getOrCreate(userId);
        List<CartItem> items = new ArrayList<>(cart.getItems());
        if (items.isEmpty()) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Cart is empty");
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));

        Order order = new Order();
        order.setPublicId(UUID.randomUUID().toString().replace("-", ""));
        order.setUser(user);
        order.setRecipientName(address.getFullName());
        order.setRecipientPhone(address.getPhone());
        order.setAddressLine1(address.getAddressLine1());
        order.setAddressLine2(address.getAddressLine2());
        order.setCity(address.getCity());
        order.setState(address.getState());
        order.setPostalCode(address.getPostalCode());
        order.setCountry(address.getCountry());

        BigDecimal subtotal = BigDecimal.ZERO;
        for (CartItem item : items) {
            Product product = productRepository.findByIdForUpdate(item.getProduct().getId())
                    .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Product not found"));
            if (!product.isActive()) {
                throw new ApiException(HttpStatus.CONFLICT, product.getName() + " is no longer available");
            }
            if (product.getStockQuantity() < item.getQuantity()) {
                throw new ApiException(HttpStatus.CONFLICT, "Only " + product.getStockQuantity() + " units available for " + product.getName());
            }
            product.setStockQuantity(product.getStockQuantity() - item.getQuantity());

            BigDecimal unit = product.getEffectivePrice();
            BigDecimal lineTotal = unit.multiply(BigDecimal.valueOf(item.getQuantity()));

            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(order);
            orderItem.setProduct(product);
            orderItem.setProductName(product.getName());
            orderItem.setUnitPrice(unit);
            orderItem.setQuantity(item.getQuantity());
            orderItem.setLineTotal(lineTotal);
            order.getItems().add(orderItem);
            subtotal = subtotal.add(lineTotal);
        }

        BigDecimal shipping = BigDecimal.ZERO;
        BigDecimal discount = BigDecimal.ZERO;
        order.setSubtotal(subtotal);
        order.setShippingCharge(shipping);
        order.setDiscount(discount);
        order.setTotalAmount(subtotal.add(shipping).subtract(discount));
        order.setPaymentMethod(request.paymentMethod());
        if (request.paymentMethod() == PaymentMethod.ONLINE) {
            order.setPaymentStatus(PaymentStatus.PAID);
            order.setOrderStatus(OrderStatus.CONFIRMED);
        } else {
            order.setPaymentStatus(PaymentStatus.PENDING);
            order.setOrderStatus(OrderStatus.PLACED);
        }

        Order saved = orderRepository.save(order);
        cartService.clear(userId);
        return OrderResponse.from(saved);
    }

    @Transactional(readOnly = true)
    public List<OrderResponse> history(Long userId) {
        return orderRepository.findByUserIdOrderByCreatedAtDesc(userId).stream()
                .map(OrderResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public OrderResponse get(UserPrincipal principal, Long id) {
        return OrderResponse.from(loadOwnedOrAdmin(principal, id));
    }

    @Transactional(readOnly = true)
    public TrackingResponse tracking(UserPrincipal principal, Long id) {
        return toTracking(loadOwnedOrAdmin(principal, id));
    }

    @Transactional(readOnly = true)
    public List<OrderResponse> listAll() {
        return orderRepository.findAllByOrderByCreatedAtDesc().stream()
                .map(OrderResponse::from)
                .toList();
    }

    @Transactional
    public OrderResponse updateStatus(Long id, UpdateOrderStatusRequest request) {
        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Order not found"));
        OrderStatus previous = order.getOrderStatus();
        OrderStatus next = request.status();
        if (previous == next) {
            return OrderResponse.from(order);
        }

        boolean canCancel = next == OrderStatus.CANCELLED
                && (previous == OrderStatus.PLACED || previous == OrderStatus.CONFIRMED);
        int previousStep = FLOW.indexOf(previous);
        int nextStep = FLOW.indexOf(next);
        boolean canAdvance = previousStep >= 0 && nextStep == previousStep + 1;
        if (!canCancel && !canAdvance) {
            throw new ApiException(HttpStatus.CONFLICT, "Invalid order status transition");
        }

        if (canCancel) {
            restoreStock(order);
            if (order.getPaymentStatus() == PaymentStatus.PAID) {
                order.setPaymentStatus(PaymentStatus.REFUND_PENDING);
            } else {
                order.setPaymentStatus(PaymentStatus.CANCELLED);
            }
        }
        if (next == OrderStatus.DELIVERED && order.getPaymentMethod() == PaymentMethod.COD) {
            order.setPaymentStatus(PaymentStatus.PAID);
        }
        order.setOrderStatus(next);
        return OrderResponse.from(orderRepository.save(order));
    }

    private Order loadOwnedOrAdmin(UserPrincipal principal, Long id) {
        if (principal.getRole() == Role.ADMIN) {
            return orderRepository.findById(id)
                    .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Order not found"));
        }
        return orderRepository.findByIdAndUserId(id, principal.getId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Order not found"));
    }

    private void restoreStock(Order order) {
        for (OrderItem item : order.getItems()) {
            if (item.getProduct() == null) {
                continue;
            }
            Product product = productRepository.findByIdForUpdate(item.getProduct().getId()).orElse(null);
            if (product != null) {
                product.setStockQuantity(product.getStockQuantity() + item.getQuantity());
            }
        }
    }

    private TrackingResponse toTracking(Order order) {
        List<TrackingResponse.TrackingEvent> events = new ArrayList<>();
        if (order.getOrderStatus() == OrderStatus.CANCELLED) {
            events.add(new TrackingResponse.TrackingEvent(OrderStatus.PLACED, order.getCreatedAt(), "Order placed"));
            events.add(new TrackingResponse.TrackingEvent(OrderStatus.CANCELLED, order.getUpdatedAt(), "Order cancelled"));
            return new TrackingResponse(order.getPublicId(), order.getOrderStatus(), "This order was cancelled", events);
        }
        Instant created = order.getCreatedAt();
        Instant updated = order.getUpdatedAt();
        int currentIndex = FLOW.indexOf(order.getOrderStatus());
        if (currentIndex < 0) {
            currentIndex = 0;
        }
        for (int i = 0; i <= currentIndex; i++) {
            OrderStatus status = FLOW.get(i);
            Instant at = i == 0 ? created : updated;
            events.add(new TrackingResponse.TrackingEvent(status, at, description(status)));
        }
        return new TrackingResponse(
                order.getPublicId(),
                order.getOrderStatus(),
                description(order.getOrderStatus()),
                events
        );
    }

    private static String description(OrderStatus status) {
        return switch (status) {
            case PLACED -> "Order placed";
            case CONFIRMED -> "Order confirmed";
            case PACKED -> "Order packed";
            case SHIPPED -> "Order shipped";
            case OUT_FOR_DELIVERY -> "Out for delivery";
            case DELIVERED -> "Order delivered";
            case CANCELLED -> "Order cancelled";
        };
    }
}
