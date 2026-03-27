package com.abhishek.quickbite_backend.repository;

import com.abhishek.quickbite_backend.entity.Order;
import com.abhishek.quickbite_backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface OrderRepository
        extends JpaRepository<Order, Long> {

    // Is user ke saare orders
    List<Order> findByUserOrderByCreatedAtDesc(User user);

    // Saare orders (admin ke liye)
    List<Order> findAllByOrderByCreatedAtDesc();
}