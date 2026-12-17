package com.fixonway.service;

import com.fixonway.dto.request.CreateServiceRequest;
import com.fixonway.dto.response.ServiceRequestResponse;
import com.fixonway.entity.ServiceRequest;
import com.fixonway.entity.User;
import com.fixonway.entity.Vehicle;
import com.fixonway.enums.*;
import com.fixonway.repository.ServiceRequestRepository;
import com.fixonway.repository.UserRepository;
import com.fixonway.repository.VehicleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ServiceRequestService {

    private final ServiceRequestRepository requestRepository;
    private final UserRepository userRepository;
    private final VehicleRepository vehicleRepository;

    @Transactional
    public ServiceRequestResponse createRequest(
            String email, CreateServiceRequest request) {

        User user = getUser(email);

        Vehicle vehicle = vehicleRepository.findByIdAndUserId(
                request.vehicleId(), user.getId()
        ).orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND, "Vehicle not found"
        ));

        validateRequest(request);

        ServiceRequest serviceRequest = ServiceRequest.builder()
                .user(user)
                .vehicle(vehicle)
                .serviceType(request.serviceType())
                .issueType(request.issueType())
                .issueDescription(clean(request.issueDescription()))
                .otherServiceDescription(clean(request.otherServiceDescription()))
                .fuelType(request.fuelType())
                .fuelQuantity(request.fuelQuantity())
                .locationAddress(request.locationAddress().trim())
                .latitude(request.latitude())
                .longitude(request.longitude())
                .additionalNotes(clean(request.additionalNotes()))
                .status(ServiceRequestStatus.REQUESTED)
                .build();

        return mapRequest(requestRepository.save(serviceRequest));
    }

    @Transactional(readOnly = true)
    public List<ServiceRequestResponse> getRequests(String email) {
        User user = getUser(email);

        return requestRepository
                .findAllByUserIdOrderByCreatedAtDesc(user.getId())
                .stream()
                .map(this::mapRequest)
                .toList();
    }

    @Transactional(readOnly = true)
    public ServiceRequestResponse getRequest(
            String email, UUID requestId) {

        User user = getUser(email);

        ServiceRequest request = getRequestByUser(
                requestId, user.getId()
        );

        return mapRequest(request);
    }

    @Transactional
    public ServiceRequestResponse cancelRequest(
            String email, UUID requestId) {

        User user = getUser(email);

        ServiceRequest request = getRequestByUser(
                requestId, user.getId()
        );

        if (request.getStatus() == ServiceRequestStatus.COMPLETED ||
                request.getStatus() == ServiceRequestStatus.CANCELLED ||
                request.getStatus() == ServiceRequestStatus.IN_PROGRESS) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "This request cannot be cancelled"
            );
        }

        request.setStatus(ServiceRequestStatus.CANCELLED);

        return mapRequest(requestRepository.save(request));
    }

    private void validateRequest(CreateServiceRequest request) {

        if ((request.latitude() == null) !=
                (request.longitude() == null)) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Latitude and longitude must be provided together"
            );
        }

        if (request.serviceType() == ServiceType.FUEL_DELIVERY) {
            if (request.fuelType() == null ||
                    request.fuelQuantity() == null) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Fuel type and quantity are required"
                );
            }

            if (request.issueType() != null) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Issue type is not applicable to fuel delivery"
                );
            }

            if (request.fuelQuantity().compareTo(BigDecimal.ZERO) <= 0) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Fuel quantity must be greater than zero"
                );
            }
        } else {
            if (request.fuelType() != null ||
                    request.fuelQuantity() != null) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Fuel details are only applicable to fuel delivery"
                );
            }
        }

        if (request.serviceType() == ServiceType.ROADSIDE_ASSISTANCE) {
            if (request.issueType() == null) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Please select an issue type"
                );
            }

            if (request.issueType() == IssueType.OTHER &&
                    isBlank(request.issueDescription())) {
                throw new ResponseStatusException(
                        HttpStatus.BAD_REQUEST,
                        "Please describe the other issue"
                );
            }
        }

        if (request.serviceType() == ServiceType.OTHER &&
                isBlank(request.otherServiceDescription())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Please describe the service you need"
            );
        }

        if ((request.serviceType() == ServiceType.MECHANIC_ASSISTANCE ||
                request.serviceType() == ServiceType.EMERGENCY_ASSISTANCE) &&
                isBlank(request.issueDescription())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Please describe the problem"
            );
        }

        if (request.serviceType() != ServiceType.ROADSIDE_ASSISTANCE &&
                request.issueType() != null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Issue type is not applicable to this service"
            );
        }
    }

    private User getUser(String email) {
        return userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "User not found"
                ));
    }

    private ServiceRequest getRequestByUser(
            UUID requestId, UUID userId) {

        return requestRepository.findByIdAndUserId(
                requestId, userId
        ).orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND, "Service request not found"
        ));
    }

    private boolean isBlank(String value) {
        return value == null || value.isBlank();
    }

    private String clean(String value) {
        return isBlank(value) ? null : value.trim();
    }

    private ServiceRequestResponse mapRequest(ServiceRequest request) {
        Vehicle vehicle = request.getVehicle();

        return new ServiceRequestResponse(
                request.getId(),
                request.getServiceType(),
                request.getStatus(),
                vehicle.getId(),
                vehicle.getBrand() + " " + vehicle.getModel(),
                vehicle.getRegistrationNumber(),
                request.getIssueType(),
                request.getIssueDescription(),
                request.getOtherServiceDescription(),
                request.getFuelType(),
                request.getFuelQuantity(),
                request.getLocationAddress(),
                request.getLatitude(),
                request.getLongitude(),
                request.getAdditionalNotes(),
                request.getCreatedAt(),
                request.getUpdatedAt()
        );
    }
}