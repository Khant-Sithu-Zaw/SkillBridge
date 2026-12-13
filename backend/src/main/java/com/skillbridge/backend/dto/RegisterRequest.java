package com.skillbridge.backend.dto;

import com.skillbridge.backend.user.entity.AccountType;

import jakarta.validation.constraints.*;

public record RegisterRequest(

        @NotBlank(message = "Full name is required") @Size(max = 100) String fullName,

        @NotBlank(message = "Email is required") @Email(message = "Invalid email format") @Size(max = 150) String email,

        @NotNull(message = "Account type is required") AccountType accountType,

        @NotBlank(message = "Password is required") @Size(min = 8, max = 72) String password,

        @NotBlank(message = "Please confirm your password") String confirmPassword

) {
}