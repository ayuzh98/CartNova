package com.cartnova.backend.controller;

import com.cartnova.backend.dto.auth.AuthResponse;
import com.cartnova.backend.dto.auth.ChangePasswordRequest;
import com.cartnova.backend.dto.auth.LoginRequest;
import com.cartnova.backend.dto.auth.RegisterRequest;
import com.cartnova.backend.dto.auth.UpdateProfileRequest;
import com.cartnova.backend.dto.user.UserResponse;
import com.cartnova.backend.security.CurrentUser;
import com.cartnova.backend.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(authService.register(request));
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest request) {
        return authService.login(request);
    }

    @GetMapping("/me")
    public UserResponse me() {
        return authService.me(CurrentUser.require().getId());
    }

    @PatchMapping("/me")
    public UserResponse updateMe(@Valid @RequestBody UpdateProfileRequest request) {
        return authService.updateMe(CurrentUser.require().getId(), request);
    }

    @PostMapping("/password")
    public ResponseEntity<Void> changePassword(@Valid @RequestBody ChangePasswordRequest request) {
        authService.changePassword(CurrentUser.require().getId(), request);
        return ResponseEntity.noContent().build();
    }
}
