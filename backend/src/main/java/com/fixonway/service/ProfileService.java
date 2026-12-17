package com.fixonway.service;

import com.fixonway.dto.request.UpdateProfileRequest;
import com.fixonway.dto.response.ProfileResponse;
import com.fixonway.entity.User;
import com.fixonway.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class ProfileService {

    private final UserRepository userRepository;

    @Transactional(readOnly = true)
    public ProfileResponse getProfile(String email) {
        User user = getUser(email);
        return mapProfile(user);
    }

    @Transactional
    public ProfileResponse updateProfile(String email, UpdateProfileRequest request) {
        User user = getUser(email);

        userRepository.findByPhoneNumberAndIdNot(
                request.phoneNumber(), user.getId()
        ).ifPresent(existing -> {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT, "Phone number is already registered"
            );
        });

        user.setFirstName(request.firstName().trim());
        user.setLastName(request.lastName().trim());
        user.setPhoneNumber(request.phoneNumber());
        user.setAddress(request.address().trim());
        user.setCity(request.city().trim());
        user.setState(request.state().trim());
        user.setCountry(request.country().trim());
        user.setPostalCode(request.postalCode().trim());

        return mapProfile(userRepository.save(user));
    }

    private User getUser(String email) {
        return userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "User not found"
                ));
    }

    private ProfileResponse mapProfile(User user) {
        return new ProfileResponse(
                user.getId(),
                user.getFirstName(),
                user.getLastName(),
                user.getFirstName() + " " + user.getLastName(),
                user.getEmail(),
                user.getPhoneNumber(),
                user.getAddress(),
                user.getCity(),
                user.getState(),
                user.getCountry(),
                user.getPostalCode(),
                user.getProfileImageUrl(),
                user.getRole()
        );
    }
}