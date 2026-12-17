package com.fixonway.repository;

import com.fixonway.entity.ProfileImage;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface ProfileImageRepository extends JpaRepository<ProfileImage, UUID> {
    Optional<ProfileImage> findByUserId(UUID userId);
}