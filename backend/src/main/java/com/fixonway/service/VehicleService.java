package com.fixonway.service;

import com.fixonway.dto.request.VehicleRequest;
import com.fixonway.dto.response.VehicleResponse;
import com.fixonway.entity.User;
import com.fixonway.entity.Vehicle;
import com.fixonway.enums.ServiceRequestStatus;
import com.fixonway.repository.ServiceRequestRepository;
import com.fixonway.repository.UserRepository;
import com.fixonway.repository.VehicleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class VehicleService {

    private final VehicleRepository vehicleRepository;
    private final UserRepository userRepository;
    private final ServiceRequestRepository requestRepository;

    @Transactional
    public VehicleResponse addVehicle(String email, VehicleRequest request) {
        User user = getUser(email);

        String registration = normalizeRegistration(
                request.registrationNumber()
        );

        if (vehicleRepository.existsByRegistrationNumber(registration)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Vehicle registration number already exists"
            );
        }

        Vehicle vehicle = Vehicle.builder()
                .user(user)
                .vehicleType(request.vehicleType())
                .brand(request.brand().trim())
                .model(request.model().trim())
                .registrationNumber(registration)
                .fuelType(request.fuelType())
                .nickname(clean(request.nickname()))
                .build();

        return mapVehicle(vehicleRepository.save(vehicle));
    }

    @Transactional(readOnly = true)
    public List<VehicleResponse> getVehicles(String email) {
        User user = getUser(email);

        return vehicleRepository
                .findAllByUserIdOrderByBrandAsc(user.getId())
                .stream()
                .map(this::mapVehicle)
                .toList();
    }

    @Transactional(readOnly = true)
    public VehicleResponse getVehicle(String email, UUID vehicleId) {
        User user = getUser(email);
        Vehicle vehicle = getVehicleByUser(vehicleId, user.getId());

        return mapVehicle(vehicle);
    }

    @Transactional
    public VehicleResponse updateVehicle(
            String email, UUID vehicleId, VehicleRequest request) {

        User user = getUser(email);
        Vehicle vehicle = getVehicleByUser(vehicleId, user.getId());

        String registration = normalizeRegistration(
                request.registrationNumber()
        );

        if (vehicleRepository.existsByRegistrationNumberAndIdNot(
                registration, vehicleId)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Vehicle registration number already exists"
            );
        }

        vehicle.setVehicleType(request.vehicleType());
        vehicle.setBrand(request.brand().trim());
        vehicle.setModel(request.model().trim());
        vehicle.setRegistrationNumber(registration);
        vehicle.setFuelType(request.fuelType());
        vehicle.setNickname(clean(request.nickname()));

        return mapVehicle(vehicleRepository.save(vehicle));
    }

    @Transactional
    public void deleteVehicle(String email, UUID vehicleId) {
        User user = getUser(email);
        Vehicle vehicle = getVehicleByUser(vehicleId, user.getId());

        boolean hasActiveRequest = requestRepository
                .existsByVehicleIdAndStatusIn(
                        vehicleId,
                        List.of(
                                ServiceRequestStatus.REQUESTED,
                                ServiceRequestStatus.SEARCHING,
                                ServiceRequestStatus.ASSIGNED,
                                ServiceRequestStatus.ACCEPTED,
                                ServiceRequestStatus.IN_PROGRESS
                        )
                );

        if (hasActiveRequest) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Cannot delete a vehicle with an active service request"
            );
        }

        vehicleRepository.delete(vehicle);
    }

    private User getUser(String email) {
        return userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "User not found"
                ));
    }

    private Vehicle getVehicleByUser(UUID vehicleId, UUID userId) {
        return vehicleRepository.findByIdAndUserId(vehicleId, userId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Vehicle not found"
                ));
    }

    private String normalizeRegistration(String registration) {
        return registration.trim()
                .replaceAll("\\s+", "")
                .toUpperCase();
    }

    private String clean(String value) {
        return value == null || value.isBlank()
                ? null : value.trim();
    }

    private VehicleResponse mapVehicle(Vehicle vehicle) {
        return new VehicleResponse(
                vehicle.getId(),
                vehicle.getVehicleType(),
                vehicle.getBrand(),
                vehicle.getModel(),
                vehicle.getRegistrationNumber(),
                vehicle.getFuelType(),
                vehicle.getNickname(),
                vehicle.getImageUrl()
        );
    }
}