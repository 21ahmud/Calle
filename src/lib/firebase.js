// src/lib/firebase.js
// Optional: Firebase helper utilities

import { 
  sendPasswordResetEmail, 
  sendEmailVerification,
  updateEmail,
  updatePassword,
  deleteUser
} from 'firebase/auth';
import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  Timestamp
} from 'firebase/firestore';
import { auth, db } from './firebase-config';

// ============================================
// Authentication Helpers
// ============================================

/**
 * Send password reset email
 * @param {string} email - User's email address
 */
export const sendPasswordReset = async (email) => {
  try {
    await sendPasswordResetEmail(auth, email);
    return { success: true, message: 'Password reset email sent!' };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Send email verification to current user
 */
export const sendVerificationEmail = async () => {
  try {
    const user = auth.currentUser;
    if (user) {
      await sendEmailVerification(user);
      return { success: true, message: 'Verification email sent!' };
    }
    return { success: false, error: 'No user logged in' };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Update user email
 * @param {string} newEmail - New email address
 */
export const changeEmail = async (newEmail) => {
  try {
    const user = auth.currentUser;
    if (user) {
      await updateEmail(user, newEmail);
      return { success: true, message: 'Email updated successfully!' };
    }
    return { success: false, error: 'No user logged in' };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Update user password
 * @param {string} newPassword - New password
 */
export const changePassword = async (newPassword) => {
  try {
    const user = auth.currentUser;
    if (user) {
      await updatePassword(user, newPassword);
      return { success: true, message: 'Password updated successfully!' };
    }
    return { success: false, error: 'No user logged in' };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Delete current user account
 */
export const deleteUserAccount = async () => {
  try {
    const user = auth.currentUser;
    if (user) {
      await deleteUser(user);
      return { success: true, message: 'Account deleted successfully!' };
    }
    return { success: false, error: 'No user logged in' };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// ============================================
// Firestore Helpers - Orders
// ============================================

/**
 * Create a new order
 * @param {string} userId - User ID
 * @param {object} orderData - Order details
 */
export const createOrder = async (userId, orderData) => {
  try {
    const order = {
      userId,
      ...orderData,
      status: 'pending',
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    };
    
    const docRef = await addDoc(collection(db, 'orders'), order);
    return { success: true, orderId: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Get user's orders
 * @param {string} userId - User ID
 */
export const getUserOrders = async (userId) => {
  try {
    const q = query(
      collection(db, 'orders'),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
    const orders = [];
    querySnapshot.forEach((doc) => {
      orders.push({ id: doc.id, ...doc.data() });
    });
    
    return { success: true, orders };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Update order status
 * @param {string} orderId - Order ID
 * @param {string} status - New status
 */
export const updateOrderStatus = async (orderId, status) => {
  try {
    const orderRef = doc(db, 'orders', orderId);
    await updateDoc(orderRef, {
      status,
      updatedAt: Timestamp.now()
    });
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// ============================================
// Firestore Helpers - Products
// ============================================

/**
 * Add a new product (admin only)
 * @param {object} productData - Product details
 */
export const addProduct = async (productData) => {
  try {
    const product = {
      ...productData,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    };
    
    const docRef = await addDoc(collection(db, 'products'), product);
    return { success: true, productId: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Get all products
 * @param {number} limitCount - Number of products to fetch
 */
export const getProducts = async (limitCount = 50) => {
  try {
    const q = query(
      collection(db, 'products'),
      orderBy('createdAt', 'desc'),
      limit(limitCount)
    );
    
    const querySnapshot = await getDocs(q);
    const products = [];
    querySnapshot.forEach((doc) => {
      products.push({ id: doc.id, ...doc.data() });
    });
    
    return { success: true, products };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Update product details
 * @param {string} productId - Product ID
 * @param {object} updates - Fields to update
 */
export const updateProduct = async (productId, updates) => {
  try {
    const productRef = doc(db, 'products', productId);
    await updateDoc(productRef, {
      ...updates,
      updatedAt: Timestamp.now()
    });
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

/**
 * Delete a product
 * @param {string} productId - Product ID
 */
export const deleteProduct = async (productId) => {
  try {
    await deleteDoc(doc(db, 'products', productId));
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// ============================================
// Firestore Helpers - User Profile
// ============================================

/**
 * Update user profile
 * @param {string} userId - User ID
 * @param {object} updates - Profile fields to update
 */
export const updateUserProfile = async (userId, updates) => {
  try {
    const userRef = doc(db, 'users', userId);
    await updateDoc(userRef, {
      ...updates,
      updatedAt: Timestamp.now()
    });
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export default {
  // Auth helpers
  sendPasswordReset,
  sendVerificationEmail,
  changeEmail,
  changePassword,
  deleteUserAccount,
  
  // Order helpers
  createOrder,
  getUserOrders,
  updateOrderStatus,
  
  // Product helpers
  addProduct,
  getProducts,
  updateProduct,
  deleteProduct,
  
  // User helpers
  updateUserProfile
};