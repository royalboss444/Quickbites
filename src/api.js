const API_BASE_URL = 'http://localhost:8083/api';

const getHeaders = () => {
  const token = localStorage.getItem('token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
};

export const api = {
  // --- AUTH ---
  register: async (data) => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) return { success: false, message: 'Registration failed or email already exists' };
      return await res.json();
    } catch(e) {
      throw e;
    }
  },

  login: async (email, password) => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, name: "dummy", phone: "" }) // backend requires these fields currently
      });
      if (!res.ok) return { success: false, message: 'Invalid credentials or account not found' };
      return await res.json();
    } catch(e) {
      throw e;
    }
  },

  googleAuth: async (token) => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/google`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token })
      });
      if (!res.ok) return { success: false, message: 'Google Authentication failed. Please try again.' };
      return await res.json();
    } catch (e) {
      throw e;
    }
  },

  // --- ORDERS ---
  placeDirectOrder: async (orderData) => {
    const res = await fetch(`${API_BASE_URL}/orders/place-direct`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(orderData)
    });
    return res;
  },

  getMyOrders: async () => {
    const res = await fetch(`${API_BASE_URL}/orders/my-orders`, {
      method: 'GET',
      headers: getHeaders()
    });
    return res.json();
  },

  cancelOrder: async (orderId) => {
    const res = await fetch(`${API_BASE_URL}/orders/${orderId}/cancel`, {
      method: 'PUT',
      headers: getHeaders()
    });
    return res;
  },

  // --- CART ---
  getCart: async () => {
    const res = await fetch(`${API_BASE_URL}/cart`, {
      method: 'GET',
      headers: getHeaders()
    });
    return res.json();
  },

  syncCart: async (cartItems) => {
    const res = await fetch(`${API_BASE_URL}/cart/sync`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(cartItems)
    });
    return res;
  }
};
