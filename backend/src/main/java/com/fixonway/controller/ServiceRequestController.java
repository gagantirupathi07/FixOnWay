package com.fixonway.controller;

import com.fixonway.dto.request.CreateServiceRequest;
import com.fixonway.dto.response.ServiceRequestResponse;
import com.fixonway.service.ServiceRequestService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/service-requests")
@RequiredArgsConstructor
public class ServiceRequestController {

    private final ServiceRequestService requestService;

    @PostMapping
    public ResponseEntity<ServiceRequestResponse> createRequest(
            Authentication authentication,
            @Valid @RequestBody CreateServiceRequest request) {

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(requestService.createRequest(
                        authentication.getName(), request
                ));
    }

    @GetMapping
    public ResponseEntity<List<ServiceRequestResponse>> getRequests(
            Authentication authentication) {

        return ResponseEntity.ok(
                requestService.getRequests(authentication.getName())
        );
    }

    @GetMapping("/{requestId}")
    public ResponseEntity<ServiceRequestResponse> getRequest(
            Authentication authentication,
            @PathVariable UUID requestId) {

        return ResponseEntity.ok(
                requestService.getRequest(
                        authentication.getName(), requestId
                )
        );
    }

    @PatchMapping("/{requestId}/cancel")
    public ResponseEntity<ServiceRequestResponse> cancelRequest(
            Authentication authentication,
            @PathVariable UUID requestId) {

        return ResponseEntity.ok(
                requestService.cancelRequest(
                        authentication.getName(), requestId
                )
        );
    }
}