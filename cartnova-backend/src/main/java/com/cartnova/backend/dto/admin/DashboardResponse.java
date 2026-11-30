package com.cartnova.backend.dto.admin;

import java.math.BigDecimal;

public record DashboardResponse(
        long totalUsers,
        long totalProducts,
        long totalOrders,
        BigDecimal totalRevenue,
        long pendingOrders,
        long lowStockProducts
) {
}
