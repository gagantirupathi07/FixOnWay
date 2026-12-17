package com.fixonway.repository;

import com.fixonway.entity.ServiceRequest;
import com.fixonway.enums.ServiceRequestStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface ServiceRequestRepository extends JpaRepository<ServiceRequest, UUID> {

    List<ServiceRequest> findAllByUserIdOrderByCreatedAtDesc(UUID userId);

    Optional<ServiceRequest> findByIdAndUserId(UUID id, UUID userId);

    boolean existsByVehicleIdAndStatusIn(
            UUID vehicleId,
            List<ServiceRequestStatus> statuses
    );
}