package com.cartnova.backend.repository;

import com.cartnova.backend.entity.Order;
import com.cartnova.backend.entity.OrderStatus;
import com.cartnova.backend.entity.PaymentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByUserIdOrderByCreatedAtDesc(Long userId);
    Optional<Order> findByIdAndUserId(Long id, Long userId);
    Optional<Order> findByPublicIdAndUserId(String publicId, Long userId);
    Optional<Order> findByPublicId(String publicId);
    List<Order> findAllByOrderByCreatedAtDesc();
    long countByOrderStatusIn(List<OrderStatus> statuses);

    @Query("select coalesce(sum(o.totalAmount), 0) from Order o where o.paymentStatus = :paid")
    BigDecimal sumRevenueByPaymentStatus(@Param("paid") PaymentStatus paid);
}
