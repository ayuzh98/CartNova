package com.cartnova.backend.service;

import com.cartnova.backend.dto.admin.DashboardResponse;
import com.cartnova.backend.dto.admin.UpdateUserEnabledRequest;
import com.cartnova.backend.dto.user.UserResponse;
import com.cartnova.backend.entity.OrderStatus;
import com.cartnova.backend.entity.PaymentStatus;
import com.cartnova.backend.entity.Role;
import com.cartnova.backend.entity.User;
import com.cartnova.backend.exception.ApiException;
import com.cartnova.backend.repository.OrderRepository;
import com.cartnova.backend.repository.ProductRepository;
import com.cartnova.backend.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
public class AdminService {

    private static final int LOW_STOCK_THRESHOLD = 10;

    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final OrderRepository orderRepository;

    public AdminService(
            UserRepository userRepository,
            ProductRepository productRepository,
            OrderRepository orderRepository
    ) {
        this.userRepository = userRepository;
        this.productRepository = productRepository;
        this.orderRepository = orderRepository;
    }

    @Transactional(readOnly = true)
    public DashboardResponse dashboard() {
        long pending = orderRepository.countByOrderStatusIn(List.of(
                OrderStatus.PLACED,
                OrderStatus.CONFIRMED,
                OrderStatus.PACKED,
                OrderStatus.SHIPPED,
                OrderStatus.OUT_FOR_DELIVERY
        ));
        BigDecimal revenue = orderRepository.sumRevenueByPaymentStatus(PaymentStatus.PAID);
        return new DashboardResponse(
                userRepository.count(),
                productRepository.count(),
                orderRepository.count(),
                revenue == null ? BigDecimal.ZERO : revenue,
                pending,
                productRepository.countByStockQuantityLessThan(LOW_STOCK_THRESHOLD)
        );
    }

    @Transactional(readOnly = true)
    public List<UserResponse> listUsers() {
        return userRepository.findAll().stream().map(UserResponse::from).toList();
    }

    @Transactional
    public UserResponse updateEnabled(Long adminId, Long userId, UpdateUserEnabledRequest request) {
        if (adminId.equals(userId) && Boolean.FALSE.equals(request.enabled())) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "You cannot disable your own account");
        }
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));
        if (user.getRole() == Role.ADMIN && Boolean.FALSE.equals(request.enabled())
                && userRepository.countByRole(Role.ADMIN) <= 1) {
            throw new ApiException(HttpStatus.CONFLICT, "Cannot disable the last admin account");
        }
        user.setEnabled(request.enabled());
        return UserResponse.from(userRepository.save(user));
    }
}
