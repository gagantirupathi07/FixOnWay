package com.fixonway.dto.response;

import com.fixonway.enums.UserRole;
import java.util.UUID;

public record ProfileResponse(
        UUID id,
        String firstName,
        String lastName,
        String fullName,
        String email,
        String phoneNumber,
        String address,
        String city,
        String state,
        String country,
        String postalCode,
        String profileImageUrl,
        UserRole role
) {}