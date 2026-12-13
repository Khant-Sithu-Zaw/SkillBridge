package com.skillbridge.backend.user.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.skillbridge.backend.user.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {

    boolean existsByEmailIgnoreCase(String email);
}
