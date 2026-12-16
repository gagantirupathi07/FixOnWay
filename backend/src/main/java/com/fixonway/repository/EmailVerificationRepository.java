package com.fixonway.repository;

import com.fixonway.entity.EmailVerification;
import com.fixonway.enums.VerificationPurpose;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
import java.util.UUID;

public interface EmailVerificationRepository extends JpaRepository<EmailVerification, UUID> {
    Optional<EmailVerification> findTopByUser_IdAndPurposeAndVerifiedAtIsNullOrderByCreatedAtDesc(
            UUID userId,
            VerificationPurpose purpose
    );
}