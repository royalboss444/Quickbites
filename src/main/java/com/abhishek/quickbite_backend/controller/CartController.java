package com.abhishek.quickbite_backend.controller;

import com.abhishek.quickbite_backend.service.CartService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    @Autowired
    private CartService cartService;

    // Cart mein item add karo
    @PostMapping("/add")
    public ResponseEntity<?> addToCart(
            @RequestParam Long menuItemId,
            @RequestParam Integer quantity) {
        return ResponseEntity.ok(
                cartService.addToCart(menuItemId, quantity));
    }

    // Meri cart dekho
    @GetMapping
    public ResponseEntity<?> getCart() {
        return ResponseEntity.ok(
                cartService.getMyCart());
    }

    // Cart se item hatao
    @DeleteMapping("/{cartItemId}")
    public ResponseEntity<?> removeItem(
            @PathVariable Long cartItemId) {
        cartService.removeFromCart(cartItemId);
        return ResponseEntity.ok("Item hata diya!");
    }

    // Poori cart clear karo
    @DeleteMapping("/clear")
    public ResponseEntity<?> clearCart() {
        cartService.clearCart();
        return ResponseEntity.ok("Cart clear ho gayi!");
    }
}