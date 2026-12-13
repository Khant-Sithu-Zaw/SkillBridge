package com.skillbridge.backend.dto;

import com.skillbridge.backend.user.entity.AccountType;

public record UserResponse(
        Long id,
        String fullName,
        String email,
        AccountType accountType) {
}