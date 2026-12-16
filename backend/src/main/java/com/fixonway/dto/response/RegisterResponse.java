package com.fixonway.dto.response;

public record RegisterResponse(
        String message,
        String email,
        boolean verificationRequired
) {}