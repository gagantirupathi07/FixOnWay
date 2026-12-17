package com.fixonway.dto.request;

import com.fixonway.enums.FuelType;
import com.fixonway.enums.IssueType;
import com.fixonway.enums.ServiceType;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.util.UUID;

public record CreateServiceRequest(
        @NotNull
        ServiceType serviceType,

        @NotNull
        UUID vehicleId,

        IssueType issueType,

        @Size(max = 500)
        String issueDescription,

        @Size(max = 500)
        String otherServiceDescription,

        FuelType fuelType,

        @DecimalMin(value = "0.01")
        @Digits(integer = 6, fraction = 2)
        BigDecimal fuelQuantity,

        @NotBlank
        @Size(max = 500)
        String locationAddress,

        @DecimalMin("-90.0")
        @DecimalMax("90.0")
        BigDecimal latitude,

        @DecimalMin("-180.0")
        @DecimalMax("180.0")
        BigDecimal longitude,

        @Size(max = 500)
        String additionalNotes
) {}