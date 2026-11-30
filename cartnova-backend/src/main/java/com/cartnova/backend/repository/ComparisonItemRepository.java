package com.cartnova.backend.repository;

import com.cartnova.backend.entity.ComparisonItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ComparisonItemRepository extends JpaRepository<ComparisonItem, Long> {
    List<ComparisonItem> findByUserIdOrderByIdAsc(Long userId);
    boolean existsByUserIdAndProductId(Long userId, Long productId);
    long countByUserId(Long userId);
    void deleteByUserIdAndProductId(Long userId, Long productId);
    void deleteByUserId(Long userId);
}
