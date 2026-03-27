package com.abhishek.quickbite_backend.dto;


import lombok.*;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class AuthResponseDTO {

    private Boolean success;
    private String message;
    private String token;
    private String email;
    private String role;
}