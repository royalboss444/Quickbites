package com.abhishek.quickbite_backend.service;

import com.abhishek.quickbite_backend.entity.*;
import com.abhishek.quickbite_backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class CartService {

    @Autowired private CartRepository cartRepository;
    @Autowired private MenuItemRepository menuItemRepository;
    @Autowired private UserRepository userRepository;

    // Current logged-in user nikalo
    private User getCurrentUser() {
        String email = SecurityContextHolder
                .getContext()
                .getAuthentication()
                .getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User nahi mila"));
    }

    // Cart mein item add karo
    public Cart addToCart(Long menuItemId, Integer quantity) {
        User user = getCurrentUser();

        MenuItem menuItem = menuItemRepository
                .findById(menuItemId)
                .orElseThrow(() ->
                        new RuntimeException("Item nahi mila"));

        // Pehle check karo item already cart mein hai?
        Optional<Cart> existingCart =
                cartRepository.findByUserAndMenuItemId(
                        user, menuItemId);

        if (existingCart.isPresent()) {
            // Hai toh quantity badhao
            Cart cart = existingCart.get();
            cart.setQuantity(
                    cart.getQuantity() + quantity);
            return cartRepository.save(cart);
        } else {
            // Nahi hai toh naya add karo
            Cart cart = Cart.builder()
                    .user(user)
                    .menuItem(menuItem)
                    .quantity(quantity)
                    .build();
            return cartRepository.save(cart);
        }
    }


    public List<Cart> getMyCart() {
        return cartRepository.findByUser(getCurrentUser());
    }


    public void removeFromCart(Long cartItemId) {
        cartRepository.deleteById(cartItemId);
    }


    public void clearCart() {
        cartRepository.deleteByUser(getCurrentUser());
    }
}