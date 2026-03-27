package com.abhishek.quickbite_backend.service;

import com.abhishek.quickbite_backend.entity.*;
import com.abhishek.quickbite_backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class RestaurantService {

    @Autowired
    private RestaurantRepository restaurantRepository;

    @Autowired
    private MenuItemRepository menuItemRepository;

    // Saare restaurants lo
    public List<Restaurant> getAllRestaurants() {
        return restaurantRepository.findAll();
    }

    // Sirf open restaurants
    public List<Restaurant> getOpenRestaurants() {
        return restaurantRepository.findByIsOpenTrue();
    }

    // Ek restaurant ka menu
    public List<MenuItem> getMenuByRestaurant(Long restaurantId) {
        return menuItemRepository
                .findByRestaurantId(restaurantId);
    }
}