package com.cartnova.backend.controller;

import com.cartnova.backend.dto.cart.CartItemRequest;
import com.cartnova.backend.dto.cart.CartResponse;
import com.cartnova.backend.dto.cart.UpdateCartItemRequest;
import com.cartnova.backend.security.CurrentUser;
import com.cartnova.backend.service.CartService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    @GetMapping
    public CartResponse get() {
        return cartService.getCart(CurrentUser.require().getId());
    }

    @PostMapping("/items")
    public CartResponse add(@Valid @RequestBody CartItemRequest request) {
        return cartService.addItem(CurrentUser.require().getId(), request);
    }

    @PutMapping("/items/{itemId}")
    public CartResponse update(@PathVariable Long itemId, @Valid @RequestBody UpdateCartItemRequest request) {
        return cartService.updateItem(CurrentUser.require().getId(), itemId, request);
    }

    @DeleteMapping("/items/{itemId}")
    public CartResponse remove(@PathVariable Long itemId) {
        return cartService.removeItem(CurrentUser.require().getId(), itemId);
    }

    @DeleteMapping
    public CartResponse clear() {
        return cartService.clear(CurrentUser.require().getId());
    }
}
