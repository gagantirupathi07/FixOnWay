package com.fixonway.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record UpdateProfileRequest(
        @NotBlank @Size(min = 2, max = 50)
        String firstName,

        @NotBlank @Size(min = 1, max = 50)
        String lastName,

        @NotBlank @Size(max = 255)
        String address,

        @NotBlank @Size(max = 50)
        String city,

        @NotBlank @Size(max = 50)
        String state,

        @NotBlank @Size(max = 50)
        String country,

        @NotBlank @Size(max = 15)
        String postalCode,

        @NotBlank
        @Pattern(regexp = "^[0-9]{10,15}$")
        String phoneNumber
) {}