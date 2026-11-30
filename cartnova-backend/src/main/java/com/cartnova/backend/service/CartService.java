package com.cartnova.backend.service;

import com.cartnova.backend.dto.cart.CartItemRequest;
import com.cartnova.backend.dto.cart.CartResponse;
import com.cartnova.backend.dto.cart.UpdateCartItemRequest;
import com.cartnova.backend.entity.Cart;
import com.cartnova.backend.entity.CartItem;
import com.cartnova.backend.entity.Product;
import com.cartnova.backend.entity.User;
import com.cartnova.backend.exception.ApiException;
import com.cartnova.backend.repository.CartItemRepository;
import com.cartnova.backend.repository.CartRepository;
import com.cartnova.backend.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
public class CartService {

    private final CartRepository cartRepository;
    private final CartItemRepository cartItemRepository;
    private final UserRepository userRepository;
    private final ProductService productService;

    public CartService(
            CartRepository cartRepository,
            CartItemRepository cartItemRepository,
            UserRepository userRepository,
            ProductService productService
    ) {
        this.cartRepository = cartRepository;
        this.cartItemRepository = cartItemRepository;
        this.userRepository = userRepository;
        this.productService = productService;
    }

    @Transactional
    public CartResponse getCart(Long userId) {
        return toResponse(getOrCreate(userId));
    }

    @Transactional
    public CartResponse addItem(Long userId, CartItemRequest request) {
        Cart cart = getOrCreate(userId);
        Product product = productService.findActive(request.productId());
        int quantity = request.quantity();
        CartItem item = cart.getItems().stream()
                .filter(existing -> existing.getProduct().getId().equals(product.getId()))
                .findFirst()
                .orElse(null);
        int nextQty = quantity + (item == null ? 0 : item.getQuantity());
        validateStock(product, nextQty);
        if (item == null) {
            item = new CartItem();
            item.setCart(cart);
            item.setProduct(product);
            item.setQuantity(nextQty);
            cart.getItems().add(item);
        } else {
            item.setQuantity(nextQty);
        }
        return toResponse(cartRepository.save(cart));
    }

    @Transactional
    public CartResponse updateItem(Long userId, Long itemId, UpdateCartItemRequest request) {
        CartItem item = cartItemRepository.findByIdAndCartUserId(itemId, userId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Cart item not found"));
        validateStock(item.getProduct(), request.quantity());
        item.setQuantity(request.quantity());
        cartItemRepository.save(item);
        return getCart(userId);
    }

    @Transactional
    public CartResponse removeItem(Long userId, Long itemId) {
        CartItem item = cartItemRepository.findByIdAndCartUserId(itemId, userId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Cart item not found"));
        cartItemRepository.delete(item);
        return getCart(userId);
    }

    @Transactional
    public CartResponse clear(Long userId) {
        Cart cart = getOrCreate(userId);
        cart.getItems().clear();
        cartRepository.save(cart);
        return toResponse(cart);
    }

    public Cart getOrCreate(Long userId) {
        return cartRepository.findByUserId(userId).orElseGet(() -> {
            User user = userRepository.findById(userId)
                    .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));
            Cart cart = new Cart();
            cart.setUser(user);
            return cartRepository.save(cart);
        });
    }

    private void validateStock(Product product, int quantity) {
        if (quantity < 1) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Quantity must be at least 1");
        }
        if (product.getStockQuantity() < quantity) {
            throw new ApiException(HttpStatus.CONFLICT, "Only " + product.getStockQuantity() + " units available");
        }
    }

    private CartResponse toResponse(Cart cart) {
        List<CartResponse.CartItemResponse> items = cart.getItems().stream()
                .map(item -> {
                    BigDecimal unit = item.getProduct().getEffectivePrice();
                    return new CartResponse.CartItemResponse(
                            item.getId(),
                            item.getProduct().getId(),
                            item.getProduct().getName(),
                            item.getProduct().getImageUrl(),
                            unit,
                            item.getQuantity(),
                            unit.multiply(BigDecimal.valueOf(item.getQuantity())),
                            item.getProduct().getStockQuantity()
                    );
                })
                .toList();
        BigDecimal subtotal = items.stream()
                .map(CartResponse.CartItemResponse::lineTotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        int count = items.stream().mapToInt(CartResponse.CartItemResponse::quantity).sum();
        return new CartResponse(cart.getId(), items, subtotal, count);
    }
}
