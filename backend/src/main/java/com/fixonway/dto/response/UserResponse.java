package com.fixonway.dto.response;

import com.fixonway.enums.UserRole;
import java.util.UUID;

public record UserResponse(
        UUID id,
        String fullName,
        String email,
        String phone,
        UserRole role
) {}