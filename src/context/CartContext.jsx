import React, { createContext, useContext, useReducer, useEffect, useRef, useState } from 'react';
import { useAuth } from './AuthContext';
import { api } from '../api';
import { restaurants } from '../data/restaurants'; // Used for matching backend cart items

const CartContext = createContext();

const initialState = {
  items: [],
  restaurant: null,
};

function cartReducer(state, action) {
  switch (action.type) {
    case 'INIT_CART': {
      return action.payload;
    }
    case 'ADD_ITEM': {
      const { item, restaurant } = action.payload;
      if (state.restaurant && state.restaurant.id !== restaurant.id) {
        return { items: [{ ...item, quantity: 1 }], restaurant: restaurant };
      }
      const existingItem = state.items.find(i => i.id === item.id);
      if (existingItem) {
        return {
          ...state,
          items: state.items.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i),
        };
      }
      return { items: [...state.items, { ...item, quantity: 1 }], restaurant: restaurant };
    }
    case 'REMOVE_ITEM': {
      const itemId = action.payload;
      const item = state.items.find(i => i.id === itemId);
      if (item.quantity === 1) {
        const newItems = state.items.filter(i => i.id !== itemId);
        return { items: newItems, restaurant: newItems.length === 0 ? null : state.restaurant };
      }
      return {
        ...state,
        items: state.items.map(i => i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i),
      };
    }
    case 'DELETE_ITEM': {
      const newItems = state.items.filter(i => i.id !== action.payload);
      return { items: newItems, restaurant: newItems.length === 0 ? null : state.restaurant };
    }
    case 'CLEAR_CART':
      return initialState;
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const [coupon, setCoupon] = useState(null);
  const { isLoggedIn, loading } = useAuth();
  const mounted = useRef(false);

  // Backend se initial load
  useEffect(() => {
    if (!loading && isLoggedIn) {
      api.getCart().then(backendCart => {
        if (backendCart && backendCart.length > 0) {
          const firstMenuItemId = backendCart[0].menuItem.id;
          let foundRestaurant = null;
          
          for (const r of restaurants) {
            const tempItem = r.menu.find(m => m.id === firstMenuItemId);
            if (tempItem) {
              foundRestaurant = r;
              break;
            }
          }
          
          if (foundRestaurant) {
            const localItems = backendCart.map(bc => {
              const staticItem = foundRestaurant.menu.find(m => m.id === bc.menuItem.id);
              if(!staticItem) return null;
              return { ...staticItem, quantity: bc.quantity };
            }).filter(i => i !== null); 
            
            if(localItems.length > 0) {
              dispatch({ type: 'INIT_CART', payload: { items: localItems, restaurant: foundRestaurant } });
            }
          }
        }
      }).catch(err => console.error("Error fetching cart from backend:", err));
    } else if (!loading && !isLoggedIn) {
      dispatch({ type: 'CLEAR_CART' });
    }
  }, [isLoggedIn, loading]);

  // Backend state sync push
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    if (isLoggedIn && !loading) {
      const syncPayload = state.items.map(i => ({ menuItemId: i.id, quantity: i.quantity }));
      api.syncCart(syncPayload).catch(err => console.error("Error syncing cart:", err));
    }
  }, [state.items, isLoggedIn, loading]);

  const addItem = (item, restaurant) => dispatch({ type: 'ADD_ITEM', payload: { item, restaurant } });
  const removeItem = (itemId) => dispatch({ type: 'REMOVE_ITEM', payload: itemId });
  const deleteItem = (itemId) => dispatch({ type: 'DELETE_ITEM', payload: itemId });
  
  const clearCart = () => {
    setCoupon(null);
    dispatch({ type: 'CLEAR_CART' });
  };
  
  const applyCoupon = (code) => {
    if (code.toUpperCase() === 'QUICK50') {
      setCoupon('QUICK50');
      return true;
    }
    return false;
  };

  const removeCoupon = () => setCoupon(null);

  const totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = state.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discount = coupon === 'QUICK50' ? totalPrice * 0.5 : 0;
  
  const getItemQuantity = (itemId) => {
    const item = state.items.find(i => i.id === itemId);
    return item ? item.quantity : 0;
  };
  
  return (
    <CartContext.Provider value={{
      items: state.items, restaurant: state.restaurant, totalItems, totalPrice,
      addItem, removeItem, deleteItem, clearCart, getItemQuantity,
      coupon, discount, applyCoupon, removeCoupon,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
}