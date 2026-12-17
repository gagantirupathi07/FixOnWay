package com.fixonway.controller;

import com.fixonway.dto.request.VehicleRequest;
import com.fixonway.dto.response.VehicleResponse;
import com.fixonway.service.VehicleService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/vehicles")
@RequiredArgsConstructor
public class VehicleController {

    private final VehicleService vehicleService;

    @PostMapping
    public ResponseEntity<VehicleResponse> addVehicle(
            Authentication authentication,
            @Valid @RequestBody VehicleRequest request) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(vehicleService.addVehicle(
                        authentication.getName(), request
                ));
    }

    @GetMapping
    public ResponseEntity<List<VehicleResponse>> getVehicles(
            Authentication authentication) {

        return ResponseEntity.ok(
                vehicleService.getVehicles(authentication.getName())
        );
    }

    @GetMapping("/{vehicleId}")
    public ResponseEntity<VehicleResponse> getVehicle(
            Authentication authentication,
            @PathVariable UUID vehicleId) {

        return ResponseEntity.ok(
                vehicleService.getVehicle(
                        authentication.getName(), vehicleId
                )
        );
    }

    @PutMapping("/{vehicleId}")
    public ResponseEntity<VehicleResponse> updateVehicle(
            Authentication authentication,
            @PathVariable UUID vehicleId,
            @Valid @RequestBody VehicleRequest request) {

        return ResponseEntity.ok(
                vehicleService.updateVehicle(
                        authentication.getName(), vehicleId, request
                )
        );
    }

    @DeleteMapping("/{vehicleId}")
    public ResponseEntity<Void> deleteVehicle(
            Authentication authentication,
            @PathVariable UUID vehicleId) {

        vehicleService.deleteVehicle(
                authentication.getName(), vehicleId
        );

        return ResponseEntity.noContent().build();
    }
}