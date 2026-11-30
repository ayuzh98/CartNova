package com.cartnova.backend.dto.order;

import com.cartnova.backend.entity.OrderStatus;

import java.time.Instant;
import java.util.List;

public record TrackingResponse(
        String publicId,
        OrderStatus currentStatus,
        String note,
        List<TrackingEvent> events
) {
    public record TrackingEvent(OrderStatus status, Instant at, String description) {
    }
}
