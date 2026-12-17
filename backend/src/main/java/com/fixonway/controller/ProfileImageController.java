package com.fixonway.controller;

import com.fixonway.entity.ProfileImage;
import com.fixonway.service.ProfileImageService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.Map;

@RestController
@RequestMapping("/api/profile/image")
@RequiredArgsConstructor
public class ProfileImageController {

    private final ProfileImageService imageService;

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Map<String, String>> uploadImage(
            @RequestParam("image") MultipartFile image,
            Authentication authentication) {

        imageService.uploadImage(authentication.getName(), image);

        return ResponseEntity.ok(
                Map.of("message", "Profile image uploaded successfully.")
        );
    }

    @GetMapping
    public ResponseEntity<byte[]> getImage(Authentication authentication) {

        ProfileImage image = imageService.getImage(authentication.getName());

        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(image.getContentType()))
                .header(HttpHeaders.CACHE_CONTROL, "no-cache")
                .body(image.getImageData());
    }

    @DeleteMapping
    public ResponseEntity<Map<String, String>> deleteImage(
            Authentication authentication) {

        imageService.deleteImage(authentication.getName());

        return ResponseEntity.ok(
                Map.of("message", "Profile image deleted successfully.")
        );
    }
}