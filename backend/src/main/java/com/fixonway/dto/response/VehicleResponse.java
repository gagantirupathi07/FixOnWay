package com.fixonway.dto.response;

import com.fixonway.enums.FuelType;
import com.fixonway.enums.VehicleType;
import java.util.UUID;

public record VehicleResponse(
        UUID id,
        VehicleType vehicleType,
        String brand,
        String model,
        String registrationNumber,
        FuelType fuelType,
        String nickname,
        String imageUrl
) {}