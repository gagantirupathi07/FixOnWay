package com.fixonway.dto.request;

import jakarta.validation.constraints.*;

public record RegisterRequest(

        @NotBlank(message = "First name is required")
        @Size(min = 2, max = 50, message = "First name must contain 2-50 characters")
        String firstName,

        @NotBlank(message = "Last name is required")
        @Size(min = 1, max = 50, message = "Last name must contain 1-50 characters")
        String lastName,

        @NotBlank(message = "Address is required")
        @Size(max = 255, message = "Address cannot exceed 255 characters")
        String address,

        @NotBlank(message = "City is required")
        @Size(max = 50)
        String city,

        @NotBlank(message = "State is required")
        @Size(max = 50)
        String state,

        @NotBlank(message = "Country is required")
        @Size(max = 50)
        String country,

        @NotBlank(message = "Postal code is required")
        @Size(max = 15)
        String postalCode,

        @NotBlank(message = "Email is required")
        @Email(message = "Enter a valid email address")
        @Size(max = 150)
        String email,

        @NotBlank(message = "Phone number is required")
        @Pattern(regexp = "^[0-9]{10,15}$", message = "Enter a valid phone number")
        String phone,

        @NotBlank(message = "Password is required")
        @Pattern(
                regexp = "^(?=\\S+$)(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[^A-Za-z0-9]).{8,12}$",
                message = "Password must contain 8-12 characters, uppercase, lowercase, number and special symbol"
        )
        String password,

        @NotBlank(message = "Role is required")
        @Pattern(regexp = "^(USER|MECHANIC)$", message = "Invalid registration role")
        String role

) {}