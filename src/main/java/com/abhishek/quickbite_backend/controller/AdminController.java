package com.abhishek.quickbite_backend.controller;

import com.abhishek.quickbite_backend.entity.Order;
import com.abhishek.quickbite_backend.repository.OrderRepository;
import com.abhishek.quickbite_backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    @Autowired private OrderRepository orderRepository;
    @Autowired private UserRepository userRepository;

    // Saare users dekho
    @GetMapping("/users")
    public ResponseEntity<?> getAllUsers() {
        return ResponseEntity.ok(
                userRepository.findAll());
    }

    // Saare orders dekho
    @GetMapping("/orders")
    public ResponseEntity<?> getAllOrders() {
        return ResponseEntity.ok(
                orderRepository.findAllByOrderByCreatedAtDesc());
    }

    // Order status update karo
    @PutMapping("/orders/{id}/status")
    public ResponseEntity<?> updateStatus(
            @PathVariable Long id,
            @RequestParam String status) {

        Order order = orderRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Order nahi mila"));
        order.setStatus(status);
        orderRepository.save(order);

        return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "Status update ho gaya: " + status
        ));
    }
}