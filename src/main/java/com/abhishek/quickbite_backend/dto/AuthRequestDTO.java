package com.abhishek.quickbite_backend.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class AuthRequestDTO {

//    @NotBlank(message = "Naam zaroori hai")
    private String name;

    @Email(message = "Valid email do")
    @NotBlank(message = "Email zaroori hai")
    private String email;

    @NotBlank(message = "Password zaroori hai")
    @Size(min = 6, message = "Password 6 characters ka hona chahiye")
    private String password;

    private String phone;
}