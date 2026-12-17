package com.fixonway.dto.request;

import com.fixonway.enums.FuelType;
import com.fixonway.enums.VehicleType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record VehicleRequest(
        @NotNull
        VehicleType vehicleType,

        @NotBlank
        @Size(max = 50)
        String brand,

        @NotBlank
        @Size(max = 50)
        String model,

        @NotBlank
        @Size(max = 20)
        @Pattern(regexp = "^[A-Za-z0-9 -]+$")
        String registrationNumber,

        @NotNull
        FuelType fuelType,

        @Size(max = 50)
        String nickname
) {}