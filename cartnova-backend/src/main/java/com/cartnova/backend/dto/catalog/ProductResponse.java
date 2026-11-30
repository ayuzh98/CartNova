package com.cartnova.backend.dto.catalog;

import com.cartnova.backend.entity.Product;

import java.math.BigDecimal;
import java.time.Instant;

public record ProductResponse(
        Long id,
        String name,
        String description,
        BigDecimal price,
        BigDecimal discountPrice,
        BigDecimal effectivePrice,
        int stockQuantity,
        String imageUrl,
        String brand,
        Long categoryId,
        String categoryName,
        boolean active,
        Instant createdAt,
        Instant updatedAt
) {
    public static ProductResponse from(Product product) {
        return new ProductResponse(
                product.getId(),
                product.getName(),
                product.getDescription(),
                product.getPrice(),
                product.getDiscountPrice(),
                product.getEffectivePrice(),
                product.getStockQuantity(),
                product.getImageUrl(),
                product.getBrand(),
                product.getCategory().getId(),
                product.getCategory().getName(),
                product.isActive(),
                product.getCreatedAt(),
                product.getUpdatedAt()
        );
    }
}
