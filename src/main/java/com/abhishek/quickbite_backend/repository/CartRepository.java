package com.abhishek.quickbite_backend.repository;

import com.abhishek.quickbite_backend.entity.Cart;
import com.abhishek.quickbite_backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface CartRepository
        extends JpaRepository<Cart, Long> {

    // Is user ki saari cart items
    List<Cart> findByUser(User user);

    // Specific item already cart mein hai?
    Optional<Cart> findByUserAndMenuItemId(
            User user, Long menuItemId);

    // User ki cart clear karo
    void deleteByUser(User user);
}