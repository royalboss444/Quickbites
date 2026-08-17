import React, { createContext, useContext, useState, useEffect } from 'react';

const PaymentContext = createContext();

export const usePayment = () => useContext(PaymentContext);

export const PaymentProvider = ({ children }) => {
  const [paymentMethods, setPaymentMethods] = useState(() => {
    const savedMethods = localStorage.getItem('paymentMethods');
    return savedMethods ? JSON.parse(savedMethods) : [
      {
        id: 'cod',
        type: 'cod',
        name: 'Cash on Delivery',
        icon: '💵',
        enabled: true,
        description: 'Pay when you receive your order'
      },
      {
        id: 'upi',
        type: 'upi',
        name: 'UPI Payment',
        icon: '📱',
        enabled: true,
        description: 'Pay using UPI apps like GPay, PhonePe, Paytm'
      },
      {
        id: 'card',
        type: 'card',
        name: 'Credit/Debit Card',
        icon: '💳',
        enabled: true,
        description: 'Visa, Mastercard, Rupay, Amex'
      },
      {
        id: 'wallet',
        type: 'wallet',
        name: 'Wallet',
        icon: '👛',
        enabled: true,
        description: 'Paytm Wallet, Amazon Pay, etc.'
      },
      {
        id: 'emi',
        type: 'emi',
        name: 'EMI',
        icon: '📊',
        enabled: true,
        description: 'Pay in easy monthly installments'
      }
    ];
  });

  const [savedCards, setSavedCards] = useState(() => {
    const savedCardsData = localStorage.getItem('savedCards');
    return savedCardsData ? JSON.parse(savedCardsData) : [];
  });

  const [walletBalance, setWalletBalance] = useState(() => {
    const savedBalance = localStorage.getItem('walletBalance');
    return savedBalance ? parseFloat(savedBalance) : 0;
  });

  const [transactions, setTransactions] = useState(() => {
    const savedTransactions = localStorage.getItem('transactions');
    return savedTransactions ? JSON.parse(savedTransactions) : [];
  });

  const [coupons, setCoupons] = useState([
    {
      id: 'WELCOME50',
      code: 'WELCOME50',
      discount: 50,
      type: 'percentage',
      minOrder: 299,
      maxDiscount: 100,
      description: 'Get 50% off on your first order',
      valid: true,
      userLimit: 1
    },
    {
      id: 'FLAT100',
      code: 'FLAT100',
      discount: 100,
      type: 'fixed',
      minOrder: 499,
      maxDiscount: 100,
      description: 'Flat ₹100 off on orders above ₹499',
      valid: true,
      userLimit: 3
    },
    {
      id: 'FREEDelivery',
      code: 'FREEDelivery',
      discount: 0,
      type: 'delivery',
      minOrder: 199,
      maxDiscount: 50,
      description: 'Free delivery on orders above ₹199',
      valid: true,
      userLimit: 5
    },
    {
      id: 'WEEKEND25',
      code: 'WEEKEND25',
      discount: 25,
      type: 'percentage',
      minOrder: 399,
      maxDiscount: 75,
      description: '25% off on weekends',
      valid: true,
      userLimit: 2
    }
  ]);

  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('cod');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [processingPayment, setProcessingPayment] = useState(false);

  useEffect(() => {
    localStorage.setItem('paymentMethods', JSON.stringify(paymentMethods));
    localStorage.setItem('savedCards', JSON.stringify(savedCards));
    localStorage.setItem('walletBalance', walletBalance.toString());
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [paymentMethods, savedCards, walletBalance, transactions]);

  const addPaymentMethod = (method) => {
    const newMethod = {
      ...method,
      id: Date.now().toString(),
      enabled: true
    };
    setPaymentMethods(prev => [...prev, newMethod]);
  };

  const removePaymentMethod = (methodId) => {
    setPaymentMethods(prev => prev.filter(method => method.id !== methodId));
  };

  const addSavedCard = (cardData) => {
    const newCard = {
      id: Date.now().toString(),
      ...cardData,
      savedAt: new Date().toISOString(),
      isDefault: savedCards.length === 0
    };
    setSavedCards(prev => [...prev, newCard]);
  };

  const removeSavedCard = (cardId) => {
    setSavedCards(prev => prev.filter(card => card.id !== cardId));
  };

  const setDefaultCard = (cardId) => {
    setSavedCards(prev => 
      prev.map(card => ({
        ...card,
        isDefault: card.id === cardId
      }))
    );
  };

  const addWalletBalance = (amount) => {
    const transaction = {
      id: Date.now().toString(),
      type: 'wallet_add',
      amount: amount,
      description: `Added ₹${amount} to wallet`,
      timestamp: new Date().toISOString(),
      status: 'completed'
    };
    
    setTransactions(prev => [transaction, ...prev]);
    setWalletBalance(prev => prev + amount);
  };

  const useWalletBalance = (amount) => {
    if (walletBalance >= amount) {
      const transaction = {
        id: Date.now().toString(),
        type: 'wallet_use',
        amount: -amount,
        description: `Used ₹${amount} from wallet`,
        timestamp: new Date().toISOString(),
        status: 'completed'
      };
      
      setTransactions(prev => [transaction, ...prev]);
      setWalletBalance(prev => prev - amount);
      return true;
    }
    return false;
  };

  const validateCoupon = (code, orderAmount) => {
    const coupon = coupons.find(c => c.code.toUpperCase() === code.toUpperCase());
    
    if (!coupon) {
      return { valid: false, error: 'Invalid coupon code' };
    }
    
    if (!coupon.valid) {
      return { valid: false, error: 'Coupon has expired' };
    }
    
    if (orderAmount < coupon.minOrder) {
      return { valid: false, error: `Minimum order amount is ₹${coupon.minOrder}` };
    }
    
    return { valid: true, coupon };
  };

  const applyCoupon = (code, orderAmount) => {
    const validation = validateCoupon(code, orderAmount);
    
    if (!validation.valid) {
      return validation;
    }
    
    setAppliedCoupon(validation.coupon);
    return { valid: true, coupon: validation.coupon };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
  };

  const calculateDiscount = (orderAmount, deliveryFee = 0) => {
    let discount = 0;
    let deliveryDiscount = 0;
    
    if (!appliedCoupon) {
      return { discount, deliveryDiscount, total: orderAmount + deliveryFee };
    }
    
    const coupon = appliedCoupon;
    
    if (coupon.type === 'percentage') {
      discount = (orderAmount * coupon.discount) / 100;
      discount = Math.min(discount, coupon.maxDiscount);
    } else if (coupon.type === 'fixed') {
      discount = Math.min(coupon.discount, coupon.maxDiscount);
    } else if (coupon.type === 'delivery') {
      deliveryDiscount = Math.min(deliveryFee, coupon.maxDiscount);
    }
    
    const total = orderAmount - discount + deliveryFee - deliveryDiscount;
    
    return {
      discount,
      deliveryDiscount,
      total: Math.max(0, total)
    };
  };

  const processPayment = async (paymentData) => {
    setProcessingPayment(true);
    
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Check wallet balance before processing
      if (paymentData.method === 'wallet') {
        if (walletBalance < paymentData.amount) {
          setProcessingPayment(false);
          return {
            success: false,
            error: 'Insufficient wallet balance'
          };
        }
        
        // Deduct from wallet
        setWalletBalance(prev => prev - paymentData.amount);
      }
      
      const transaction = {
        id: Date.now().toString(),
        orderId: paymentData.orderId,
        type: 'payment',
        amount: paymentData.amount,
        method: paymentData.method,
        description: `Payment for order #${paymentData.orderId}`,
        timestamp: new Date().toISOString(),
        status: 'completed',
        details: paymentData
      };
      
      setTransactions(prev => [transaction, ...prev]);
      
      setProcessingPayment(false);
      
      return {
        success: true,
        transactionId: transaction.id,
        message: 'Payment successful!'
      };
      
    } catch (error) {
      setProcessingPayment(false);
      
      return {
        success: false,
        error: 'Payment failed. Please try again.'
      };
    }
  };

  const getPaymentMethodIcon = (methodId) => {
    const method = paymentMethods.find(m => m.id === methodId);
    return method ? method.icon : '💳';
  };

  const getPaymentMethodName = (methodId) => {
    const method = paymentMethods.find(m => m.id === methodId);
    return method ? method.name : 'Unknown';
  };

  const getTransactionsByType = (type) => {
    return transactions.filter(t => t.type === type);
  };

  const getTotalSpent = () => {
    return transactions
      .filter(t => t.type === 'payment' && t.status === 'completed')
      .reduce((sum, t) => sum + t.amount, 0);
  };

  const value = {
    paymentMethods,
    savedCards,
    walletBalance,
    transactions,
    coupons,
    selectedPaymentMethod,
    appliedCoupon,
    processingPayment,
    setSelectedPaymentMethod,
    addPaymentMethod,
    removePaymentMethod,
    addSavedCard,
    removeSavedCard,
    setDefaultCard,
    addWalletBalance,
    useWalletBalance,
    validateCoupon,
    applyCoupon,
    removeCoupon,
    calculateDiscount,
    processPayment,
    getPaymentMethodIcon,
    getPaymentMethodName,
    getTransactionsByType,
    getTotalSpent
  };

  return (
    <PaymentContext.Provider value={value}>
      {children}
    </PaymentContext.Provider>
  );
};
