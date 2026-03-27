package com.abhishek.quickbite_backend.controller;

import com.abhishek.quickbite_backend.service.RestaurantService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/restaurants")
public class RestaurantController {

    @Autowired
    private RestaurantService restaurantService;

    // GET /api/restaurants → sab restaurants
    @GetMapping
    public ResponseEntity<?> getAllRestaurants() {
        return ResponseEntity.ok(
                restaurantService.getAllRestaurants());
    }

    // GET /api/restaurants/open → sirf open wale
    @GetMapping("/open")
    public ResponseEntity<?> getOpenRestaurants() {
        return ResponseEntity.ok(
                restaurantService.getOpenRestaurants());
    }

    // GET /api/restaurants/1/menu → restaurant ka menu
    @GetMapping("/{id}/menu")
    public ResponseEntity<?> getMenu(
            @PathVariable Long id) {
        return ResponseEntity.ok(
                restaurantService.getMenuByRestaurant(id));
    }
}