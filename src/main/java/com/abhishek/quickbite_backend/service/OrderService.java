package com.abhishek.quickbite_backend.service;

import com.abhishek.quickbite_backend.entity.*;
import com.abhishek.quickbite_backend.repository.*;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private UserRepository userRepository;

    // Current logged-in user
    private User getCurrentUser() {
        String email = SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getName();

        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User nahi mila"));
    }

    // ✅ Order place karo (cart se)
    @Transactional
    public Order placeOrder() {

        User user = getCurrentUser();

        // Cart items lo
        List<Cart> cartItems = cartRepository.findByUser(user);

        if (cartItems.isEmpty()) {
            throw new RuntimeException(
                    "Cart khali hai! Pehle items add karo.");
        }

        // Restaurant (first item se)
        Restaurant restaurant =
                cartItems.get(0).getMenuItem().getRestaurant();

        // Total calculate
        double total = cartItems.stream()
                .mapToDouble(item ->
                        item.getMenuItem().getPrice() * item.getQuantity())
                .sum();

        // Order create karo
        Order order = Order.builder()
                .user(user)
                .restaurant(restaurant)
                .totalAmount(total)
                .status("PLACED") // optional but recommended
                .build();

        List<OrderItem> orderItems = cartItems.stream()
                .map(cartItem -> OrderItem.builder()
                        .orderRef(order)          // ← "order" की जगह "orderRef"
                        .menuItem(cartItem.getMenuItem())
                        .quantity(cartItem.getQuantity())
                        .price(cartItem.getMenuItem().getPrice())
                        .build())
                .collect(Collectors.toList());
        order.setOrderItems();

        // Save order
        Order savedOrder = orderRepository.save(order);

        // Cart clear karo
        cartRepository.deleteByUser(user);

        return savedOrder;
    }

    // ✅ Mere orders
    public List<Order> getMyOrders() {
        return orderRepository
                .findByUserOrderByCreatedAtDesc(getCurrentUser());
    }

    // ✅ Order cancel
    public Order cancelOrder(Long orderId) {

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() ->
                        new RuntimeException("Order nahi mila"));

        if (!order.getStatus().equals("PLACED")) {
            throw new RuntimeException(
                    "Sirf PLACED order cancel ho sakta hai!");
        }

        order.setStatus("CANCELLED");

        return orderRepository.save(order);
    }

    // ✅ Admin - sab orders
    public List<Order> getAllOrders() {
        return orderRepository
                .findAllByOrderByCreatedAtDesc();
    }

    // ✅ Admin - status update
    public Order updateStatus(Long orderId, String status) {

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() ->
                        new RuntimeException("Order nahi mila"));

        order.setStatus(status);

        return orderRepository.save(order);
    }
}