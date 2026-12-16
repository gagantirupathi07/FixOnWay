package com.fixonway.service;

import com.fixonway.entity.EmailVerification;
import com.fixonway.entity.User;
import com.fixonway.enums.VerificationPurpose;
import com.fixonway.repository.EmailVerificationRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import java.security.SecureRandom;
import java.time.Duration;
import java.time.LocalDateTime;

@Service
public class EmailVerificationService {

    private final EmailVerificationRepository repository;
    private final PasswordEncoder passwordEncoder;
    private final EmailService emailService;
    private final SecureRandom random = new SecureRandom();

    @Value("${app.otp.expiration}")
    private long otpExpiration;

    @Value("${app.otp.resend-cooldown}")
    private long resendCooldown;

    public EmailVerificationService(
            EmailVerificationRepository repository,
            PasswordEncoder passwordEncoder,
            EmailService emailService) {
        this.repository = repository;
        this.passwordEncoder = passwordEncoder;
        this.emailService = emailService;
    }

    @Transactional
    public void sendVerificationOtp(User user) {
        sendOtp(user, VerificationPurpose.EMAIL_VERIFICATION);
    }

    @Transactional
    public void sendPasswordResetOtp(User user) {
        sendOtp(user, VerificationPurpose.PASSWORD_RESET);
    }

    private void sendOtp(User user, VerificationPurpose purpose) {
        var existing = repository
                .findTopByUser_IdAndPurposeAndVerifiedAtIsNullOrderByCreatedAtDesc(
                        user.getId(), purpose);

        if (existing.isPresent()) {
            LocalDateTime allowedTime = existing.get().getCreatedAt()
                    .plus(Duration.ofMillis(resendCooldown));

            if (LocalDateTime.now().isBefore(allowedTime)) {
                throw new ResponseStatusException(
                        HttpStatus.TOO_MANY_REQUESTS,
                        "Please wait before requesting another OTP");
            }
        }

        String otp = String.format("%06d", random.nextInt(1_000_000));

        EmailVerification verification = EmailVerification.builder()
                .user(user)
                .otpHash(passwordEncoder.encode(otp))
                .purpose(purpose)
                .expiresAt(LocalDateTime.now().plus(Duration.ofMillis(otpExpiration)))
                .attempts(0)
                .build();

        repository.save(verification);

        if (purpose == VerificationPurpose.EMAIL_VERIFICATION) {
            emailService.sendOtp(user.getEmail(), otp);
        } else {
            emailService.sendPasswordResetOtp(user.getEmail(), otp);
        }
    }

    @Transactional(noRollbackFor = ResponseStatusException.class)
    public void verifyOtp(User user, String submittedOtp) {
        verifyOtp(user, submittedOtp, VerificationPurpose.EMAIL_VERIFICATION);
    }

    @Transactional(noRollbackFor = ResponseStatusException.class)
    public void verifyPasswordResetOtp(User user, String submittedOtp) {
        verifyOtp(user, submittedOtp, VerificationPurpose.PASSWORD_RESET);
    }

    private void verifyOtp(
            User user,
            String submittedOtp,
            VerificationPurpose purpose) {

        EmailVerification verification = repository
                .findTopByUser_IdAndPurposeAndVerifiedAtIsNullOrderByCreatedAtDesc(
                        user.getId(), purpose)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.BAD_REQUEST, "No pending OTP found"));

        if (!LocalDateTime.now().isBefore(verification.getExpiresAt())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "OTP has expired");
        }

        if (verification.getAttempts() >= 5) {
            throw new ResponseStatusException(
                    HttpStatus.TOO_MANY_REQUESTS,
                    "Maximum OTP attempts exceeded");
        }

        if (!passwordEncoder.matches(submittedOtp, verification.getOtpHash())) {
            verification.setAttempts(verification.getAttempts() + 1);
            repository.save(verification);

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Invalid OTP");
        }

        verification.setVerifiedAt(LocalDateTime.now());
    }
}