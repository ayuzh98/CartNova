package com.cartnova.backend.dto.cart;

import java.math.BigDecimal;
import java.util.List;

public record CartResponse(
        Long cartId,
        List<CartItemResponse> items,
        BigDecimal subtotal,
        int itemCount
) {
    public record CartItemResponse(
            Long itemId,
            Long productId,
            String productName,
            String imageUrl,
            BigDecimal unitPrice,
            int quantity,
            BigDecimal lineTotal,
            int stockQuantity
    ) {
    }
}
