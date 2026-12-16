package com.fixonway.service;

import com.fixonway.dto.request.*;
import com.fixonway.dto.response.*;
import com.fixonway.entity.RefreshToken;
import com.fixonway.entity.User;
import com.fixonway.enums.AccountStatus;
import com.fixonway.enums.UserRole;
import com.fixonway.repository.RefreshTokenRepository;
import com.fixonway.repository.UserRepository;
import com.fixonway.security.jwt.JwtService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.time.Duration;
import java.time.LocalDateTime;
import java.util.Base64;
import java.util.Locale;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final EmailVerificationService verificationService;
    private final JwtService jwtService;
    private final SecureRandom random = new SecureRandom();

    @Value("${app.jwt.refresh-expiration}")
    private long refreshExpiration;

    public AuthService(
            UserRepository userRepository,
            RefreshTokenRepository refreshTokenRepository,
            PasswordEncoder passwordEncoder,
            EmailVerificationService verificationService,
            JwtService jwtService) {
        this.userRepository = userRepository;
        this.refreshTokenRepository = refreshTokenRepository;
        this.passwordEncoder = passwordEncoder;
        this.verificationService = verificationService;
        this.jwtService = jwtService;
    }

    @Transactional
    public RegisterResponse register(RegisterRequest request) {
        String email = request.email().trim().toLowerCase(Locale.ROOT);
        String phone = request.phone().trim();

        if (userRepository.existsByEmailIgnoreCase(email)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT, "Email is already registered");
        }

        if (userRepository.existsByPhoneNumber(phone)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT, "Phone number is already registered");
        }

        User user = User.builder()
                .firstName(request.firstName().trim())
                .lastName(request.lastName().trim())
                .address(request.address().trim())
                .city(request.city().trim())
                .state(request.state().trim())
                .country(request.country().trim())
                .postalCode(request.postalCode().trim())
                .email(email)
                .phoneNumber(phone)
                .password(passwordEncoder.encode(request.password()))
                .role(UserRole.USER)
                .status(AccountStatus.PENDING_VERIFICATION)
                .emailVerified(false)
                .build();

        User savedUser = userRepository.save(user);

        verificationService.sendVerificationOtp(savedUser);

        return new RegisterResponse(
                "Registration successful. Please verify your email.",
                savedUser.getEmail(),
                true
        );
    }

    @Transactional(noRollbackFor = ResponseStatusException.class)
    public String verifyEmail(VerifyEmailRequest request) {
        String email = request.email().trim().toLowerCase(Locale.ROOT);

        User user = userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "User not found"));

        if (user.isEmailVerified()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Email is already verified");
        }

        verificationService.verifyOtp(user, request.otp());

        user.setEmailVerified(true);
        user.setStatus(AccountStatus.ACTIVE);

        return "Email verified successfully. Your account is now active.";
    }

    @Transactional
    public RegisterResponse resendOtp(ResendOtpRequest request) {
        String email = request.email().trim().toLowerCase(Locale.ROOT);

        User user = userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "User not found"));

        if (user.isEmailVerified()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Email is already verified");
        }

        verificationService.sendVerificationOtp(user);

        return new RegisterResponse(
                "Verification OTP sent successfully.",
                user.getEmail(),
                true
        );
    }

    @Transactional
    public AuthResponse login(LoginRequest request) {
        String email = request.email().trim().toLowerCase(Locale.ROOT);

        User user = userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED, "Invalid email or password"));

        if (!passwordEncoder.matches(request.password(), user.getPassword())) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED, "Invalid email or password");
        }

        if (!user.isEmailVerified() ||
                user.getStatus() != AccountStatus.ACTIVE) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN, "Please verify your email first");
        }

        String accessToken = jwtService.generateAccessToken(user);
        String refreshToken = generateRefreshToken();

        saveRefreshToken(user, refreshToken);

        return new AuthResponse(
                accessToken,
                refreshToken,
                "Bearer",
                toUserResponse(user)
        );
    }

    @Transactional
    public AuthResponse refresh(RefreshTokenRequest request) {
        String tokenHash = hashToken(request.refreshToken());

        RefreshToken existing = refreshTokenRepository.findByTokenHash(tokenHash)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED, "Invalid refresh token"));

        if (existing.isRevoked() ||
                !LocalDateTime.now().isBefore(existing.getExpiresAt())) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED, "Refresh token has expired or been revoked");
        }

        User user = existing.getUser();

        if (!user.isEmailVerified() ||
                user.getStatus() != AccountStatus.ACTIVE) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN, "Account is not active");
        }

        existing.setRevoked(true);
        refreshTokenRepository.save(existing);

        String newRefreshToken = generateRefreshToken();
        saveRefreshToken(user, newRefreshToken);

        String newAccessToken = jwtService.generateAccessToken(user);

        return new AuthResponse(
                newAccessToken,
                newRefreshToken,
                "Bearer",
                toUserResponse(user)
        );
    }

    @Transactional
    public String logout(LogoutRequest request) {
        String tokenHash = hashToken(request.refreshToken());

        refreshTokenRepository.findByTokenHash(tokenHash)
                .ifPresent(token -> {
                    token.setRevoked(true);
                    refreshTokenRepository.save(token);
                });

        return "Logged out successfully.";
    }

    @Transactional
    public String forgotPassword(ForgotPasswordRequest request) {
        String email = request.email().trim().toLowerCase(Locale.ROOT);

        userRepository.findByEmailIgnoreCase(email)
                .filter(user -> user.isEmailVerified()
                        && user.getStatus() == AccountStatus.ACTIVE)
                .ifPresent(verificationService::sendPasswordResetOtp);

        return "If an eligible account exists, a password reset OTP has been sent.";
    }

    @Transactional(noRollbackFor = ResponseStatusException.class)
    public String resetPassword(ResetPasswordRequest request) {
        String email = request.email().trim().toLowerCase(Locale.ROOT);

        User user = userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.BAD_REQUEST, "Invalid reset request"));

        if (!user.isEmailVerified() ||
                user.getStatus() != AccountStatus.ACTIVE) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Invalid reset request");
        }

        verificationService.verifyPasswordResetOtp(user, request.otp());

        user.setPassword(passwordEncoder.encode(request.newPassword()));

        refreshTokenRepository.deleteAllByUser_Id(user.getId());

        return "Password reset successfully. Please log in again.";
    }

    @Transactional(readOnly = true)
    public UserResponse getCurrentUser(String email) {
        User user = userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "User not found"));

        return toUserResponse(user);
    }

    private void saveRefreshToken(User user, String token) {
        RefreshToken refreshToken = RefreshToken.builder()
                .user(user)
                .tokenHash(hashToken(token))
                .expiresAt(LocalDateTime.now().plus(Duration.ofMillis(refreshExpiration)))
                .revoked(false)
                .build();

        refreshTokenRepository.save(refreshToken);
    }

    private String generateRefreshToken() {
        byte[] bytes = new byte[64];
        random.nextBytes(bytes);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
    }

    private String hashToken(String token) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(token.getBytes(StandardCharsets.UTF_8));
            return Base64.getEncoder().encodeToString(hash);
        } catch (Exception e) {
            throw new IllegalStateException("Unable to hash refresh token", e);
        }
    }

    private UserResponse toUserResponse(User user) {
        return new UserResponse(
                user.getId(),
                user.getFirstName() + " " + user.getLastName(),
                user.getEmail(),
                user.getPhoneNumber(),
                user.getRole()
        );
    }
}