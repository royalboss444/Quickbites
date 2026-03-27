package com.abhishek.quickbite_backend.service;

import com.abhishek.quickbite_backend.dto.*;
import com.abhishek.quickbite_backend.entity.*;
import com.abhishek.quickbite_backend.repository.UserRepository;
import com.abhishek.quickbite_backend.security.JwtUtil;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.*;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired private UserRepository userRepository;
    @Autowired private PasswordEncoder passwordEncoder;
    @Autowired private JwtUtil jwtUtil;
    @Autowired private AuthenticationManager authManager;

    public AuthResponseDTO register(AuthRequestDTO dto) {

        if (userRepository.existsByEmail(dto.getEmail())) {
            return AuthResponseDTO.builder()
                    .success(false)
                    .message("Email already registered!")
                    .build();
        }

        User user = User.builder()
                .name(dto.getName())
                .email(dto.getEmail())
                .password(passwordEncoder.encode(dto.getPassword()))
                .phone(dto.getPhone())
                .role(Role.USER)
                .build();

        userRepository.save(user);

        String token = jwtUtil.generateToken(user.getEmail());

        return AuthResponseDTO.builder()
                .success(true)
                .message("Registration successful!")
                .token(token)
                .email(user.getEmail())
                .role(String.valueOf(user.getRole()))
                .build();
    }

    public AuthResponseDTO login(AuthRequestDTO dto) {

        authManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        dto.getEmail(), dto.getPassword()));

        User user = userRepository.findByEmail(dto.getEmail())
                .orElseThrow(() ->
                        new UsernameNotFoundException("User not found"));

        String token = jwtUtil.generateToken(user.getEmail());

        return AuthResponseDTO.builder()
                .success(true)
                .message("Login successful!")
                .token(token)
                .email(user.getEmail())
                .role(String.valueOf(user.getRole()))
                .build();
    }
}
