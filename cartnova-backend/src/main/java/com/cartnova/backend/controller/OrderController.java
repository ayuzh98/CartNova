package com.cartnova.backend.controller;

import com.cartnova.backend.dto.order.CheckoutRequest;
import com.cartnova.backend.dto.order.OrderResponse;
import com.cartnova.backend.dto.order.TrackingResponse;
import com.cartnova.backend.security.CurrentUser;
import com.cartnova.backend.service.OrderService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping("/checkout")
    public ResponseEntity<OrderResponse> checkout(@Valid @RequestBody CheckoutRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(orderService.checkout(CurrentUser.require().getId(), request));
    }

    @GetMapping("/orders")
    public List<OrderResponse> history() {
        return orderService.history(CurrentUser.require().getId());
    }

    @GetMapping("/orders/{id}")
    public OrderResponse get(@PathVariable Long id) {
        return orderService.get(CurrentUser.require(), id);
    }

    @GetMapping("/orders/{id}/tracking")
    public TrackingResponse tracking(@PathVariable Long id) {
        return orderService.tracking(CurrentUser.require(), id);
    }
}
