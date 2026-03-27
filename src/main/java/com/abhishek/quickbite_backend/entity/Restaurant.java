package com.abhishek.quickbite_backend.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "restaurants")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Restaurant {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private String address;

    private Double rating;

    private Boolean isOpen;

    @ManyToOne
    @JoinColumn(name = "owner_id")
    private User owner;
}
