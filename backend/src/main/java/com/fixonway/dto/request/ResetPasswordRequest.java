package com.fixonway.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public record ResetPasswordRequest(
        @NotBlank
        @Email
        String email,

        @NotBlank
        @Pattern(regexp = "^[0-9]{6}$", message = "OTP must contain exactly 6 digits")
        String otp,

        @NotBlank
        @Pattern(
                regexp = "^(?=\\S+$)(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[^A-Za-z0-9]).{8,12}$",
                message = "Password must contain uppercase, lowercase, number and special character"
        )
        String newPassword
) {}