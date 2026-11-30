package com.cartnova.backend.dto.auth;

import com.cartnova.backend.dto.user.UserResponse;

public record AuthResponse(
        String token,
        String tokenType,
        long expiresInMs,
        UserResponse user
) {
}
