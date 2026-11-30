package com.cartnova.backend.dto.catalog;

import com.cartnova.backend.entity.Category;

public record CategoryResponse(
        Long id,
        String name,
        String description,
        String imageUrl,
        boolean active
) {
    public static CategoryResponse from(Category category) {
        return new CategoryResponse(
                category.getId(),
                category.getName(),
                category.getDescription(),
                category.getImageUrl(),
                category.isActive()
        );
    }
}
