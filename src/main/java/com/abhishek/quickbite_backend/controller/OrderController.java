package com.abhishek.quickbite_backend.controller;

import com.abhishek.quickbite_backend.service.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    @Autowired
    private OrderService orderService;

    // Order place karo
    @PostMapping("/place")
    public ResponseEntity<?> placeOrder() {
        return ResponseEntity.ok(
                orderService.placeOrder());
    }

    // Mera order history
    @GetMapping("/my-orders")
    public ResponseEntity<?> getMyOrders() {
        return ResponseEntity.ok(
                orderService.getMyOrders());
    }

    // Order cancel karo
    @PutMapping("/{id}/cancel")
    public ResponseEntity<?> cancelOrder(
            @PathVariable Long id) {
        return ResponseEntity.ok(
                orderService.cancelOrder(id));
    }

    // ADMIN — saare orders
    @GetMapping("/admin/all")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getAllOrders() {
        return ResponseEntity.ok(
                orderService.getAllOrders());
    }

    // ADMIN — status update karo
    @PutMapping("/admin/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> updateStatus(
            @PathVariable Long id,
            @RequestParam String status) {
        return ResponseEntity.ok(
                orderService.updateStatus(id, status));
    }
}
