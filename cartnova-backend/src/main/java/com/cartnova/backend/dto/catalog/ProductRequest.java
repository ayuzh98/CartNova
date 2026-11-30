package com.cartnova.backend.dto.catalog;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;

public record ProductRequest(
        @NotBlank @Size(max = 180) String name,
        String description,
        @NotNull @DecimalMin("0.00") BigDecimal price,
        @DecimalMin("0.00") BigDecimal discountPrice,
        @NotNull @Min(0) Integer stockQuantity,
        @Size(max = 500) String imageUrl,
        @Size(max = 120) String brand,
        @NotNull Long categoryId,
        Boolean active
) {
}
