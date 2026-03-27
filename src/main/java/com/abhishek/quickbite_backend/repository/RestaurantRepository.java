package com.abhishek.quickbite_backend.repository;

import com.abhishek.quickbite_backend.entity.Restaurant;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface RestaurantRepository
        extends JpaRepository<Restaurant, Long> {

    List<Restaurant> findByIsOpenTrue();
}