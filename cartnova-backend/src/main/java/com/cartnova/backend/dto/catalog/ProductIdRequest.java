package com.cartnova.backend.dto.catalog;

import jakarta.validation.constraints.NotNull;

public record ProductIdRequest(@NotNull Long productId) {
}
