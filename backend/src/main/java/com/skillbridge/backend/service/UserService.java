package com.skillbridge.backend.service;

import java.util.Locale;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.skillbridge.backend.common.exception.EmailAlreadyExistsException;
import com.skillbridge.backend.common.exception.PasswordMismatchException;
import com.skillbridge.backend.dto.RegisterRequest;
import com.skillbridge.backend.dto.UserResponse;
import com.skillbridge.backend.user.entity.User;
import com.skillbridge.backend.user.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class UserService {

        private final UserRepository userRepository;
        private final PasswordEncoder passwordEncoder;

        public UserResponse register(RegisterRequest request) {

                if (!request.password().equals(request.confirmPassword())) {
                        throw new PasswordMismatchException(
                                        "Password and confirm password do not match.");
                }

                if (userRepository.existsByEmailIgnoreCase(request.email().trim())) {
                        throw new EmailAlreadyExistsException(
                                        "Email is already registered.");
                }
                String email = request.email()
                                .trim()
                                .toLowerCase(Locale.ROOT);

                if (userRepository.existsByEmailIgnoreCase(email)) {
                        throw new IllegalArgumentException(
                                        "Email is already registered");
                }

                User user = User.builder()
                                .fullName(request.fullName().trim())
                                .email(email)
                                .accountType(request.accountType())
                                .password(passwordEncoder.encode(request.password()))
                                .build();

                User savedUser = userRepository.save(user);

                return new UserResponse(
                                savedUser.getId(),
                                savedUser.getFullName(),
                                savedUser.getEmail(),
                                savedUser.getAccountType());
        }
}