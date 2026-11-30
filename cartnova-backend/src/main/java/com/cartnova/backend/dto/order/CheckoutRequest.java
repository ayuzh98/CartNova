package com.cartnova.backend.dto.order;

import com.cartnova.backend.entity.PaymentMethod;
import jakarta.validation.constraints.NotNull;

public record CheckoutRequest(
        @NotNull Long addressId,
        @NotNull PaymentMethod paymentMethod
) {
}
