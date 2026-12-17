package com.fixonway.dto.response;

import com.fixonway.enums.FuelType;
import com.fixonway.enums.IssueType;
import com.fixonway.enums.ServiceRequestStatus;
import com.fixonway.enums.ServiceType;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

public record ServiceRequestResponse(
        UUID id,
        ServiceType serviceType,
        ServiceRequestStatus status,
        UUID vehicleId,
        String vehicleName,
        String registrationNumber,
        IssueType issueType,
        String issueDescription,
        String otherServiceDescription,
        FuelType fuelType,
        BigDecimal fuelQuantity,
        String locationAddress,
        BigDecimal latitude,
        BigDecimal longitude,
        String additionalNotes,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {}