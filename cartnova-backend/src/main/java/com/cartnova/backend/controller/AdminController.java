package com.cartnova.backend.controller;

import com.cartnova.backend.dto.admin.DashboardResponse;
import com.cartnova.backend.dto.admin.UpdateUserEnabledRequest;
import com.cartnova.backend.dto.order.OrderResponse;
import com.cartnova.backend.dto.order.UpdateOrderStatusRequest;
import com.cartnova.backend.dto.user.UserResponse;
import com.cartnova.backend.security.CurrentUser;
import com.cartnova.backend.service.AdminService;
import com.cartnova.backend.service.OrderService;
import jakarta.validation.Valid;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final AdminService adminService;
    private final OrderService orderService;

    public AdminController(AdminService adminService, OrderService orderService) {
        this.adminService = adminService;
        this.orderService = orderService;
    }

    @GetMapping("/dashboard")
    public DashboardResponse dashboard() {
        return adminService.dashboard();
    }

    @GetMapping("/users")
    public List<UserResponse> users() {
        return adminService.listUsers();
    }

    @PatchMapping("/users/{id}")
    public UserResponse updateUser(@PathVariable Long id, @Valid @RequestBody UpdateUserEnabledRequest request) {
        return adminService.updateEnabled(CurrentUser.require().getId(), id, request);
    }

    @GetMapping("/orders")
    public List<OrderResponse> orders() {
        return orderService.listAll();
    }

    @GetMapping("/orders/{id}")
    public OrderResponse order(@PathVariable Long id) {
        return orderService.get(CurrentUser.require(), id);
    }

    @PatchMapping("/orders/{id}/status")
    public OrderResponse updateStatus(@PathVariable Long id, @Valid @RequestBody UpdateOrderStatusRequest request) {
        return orderService.updateStatus(id, request);
    }
}
