import React, { createContext, useState, useEffect, useContext } from 'react';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase-config';
import { AuthContext } from '@/context/AuthContext';
export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const { currentUser } = useContext(AuthContext);

  // Load cart from Firestore when user logs in
  useEffect(() => {
    const loadCart = async () => {
      if (currentUser) {
        try {
          const cartDoc = await getDoc(doc(db, 'carts', currentUser.uid));
          if (cartDoc.exists()) {
            setCart(cartDoc.data().items || []);
          }
        } catch (error) {
          console.error('Error loading cart:', error);
        }
      } else {
        setCart([]);
      }
    };

    loadCart();
  }, [currentUser]);

  // Save cart to Firestore
  const saveCart = async (cartItems) => {
    if (currentUser) {
      try {
        await setDoc(doc(db, 'carts', currentUser.uid), {
          items: cartItems,
          updatedAt: new Date().toISOString()
        });
      } catch (error) {
        console.error('Error saving cart:', error);
      }
    }
  };

  const addToCart = async (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    let newCart;
    
    if (existingItem) {
      newCart = cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      newCart = [...cart, { ...product, quantity: 1 }];
    }
    
    setCart(newCart);
    await saveCart(newCart);
  };

  const removeFromCart = async (productId) => {
    const newCart = cart.filter(item => item.id !== productId);
    setCart(newCart);
    await saveCart(newCart);
  };

  const updateQuantity = async (productId, quantity) => {
    if (quantity <= 0) {
      await removeFromCart(productId);
      return;
    }
    
    const newCart = cart.map(item =>
      item.id === productId ? { ...item, quantity } : item
    );
    setCart(newCart);
    await saveCart(newCart);
  };

  const clearCart = async () => {
    setCart([]);
    await saveCart([]);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};