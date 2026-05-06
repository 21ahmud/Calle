// lib/favorites.js
// Helper functions for managing favorites in Firebase

import { collection, query, where, getDocs, addDoc, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase-config';

/**
 * Add a product to user's favorites
 */
export const addToFavorites = async (userId, product) => {
  try {
    // Check if product is already in favorites
    const existingFavorite = await checkIfFavorite(userId, product.id);
    
    if (existingFavorite) {
      return { success: false, message: 'Product is already in favorites' };
    }

    // Add to favorites collection
    const favoriteData = {
      userId,
      productId: product.id,
      productName: product.name,
      productPrice: product.price,
      productImage: product.image,
      productCategory: product.category || '',
      createdAt: serverTimestamp()
    };

    const docRef = await addDoc(collection(db, 'favorites'), favoriteData);
    
    return { 
      success: true, 
      message: 'Added to favorites',
      id: docRef.id 
    };
  } catch (error) {
    console.error('Error adding to favorites:', error);
    return { 
      success: false, 
      message: 'Failed to add to favorites' 
    };
  }
};

/**
 * Remove a product from favorites
 */
export const removeFromFavorites = async (userId, productId) => {
  try {
    const favoritesQuery = query(
      collection(db, 'favorites'),
      where('userId', '==', userId),
      where('productId', '==', productId)
    );
    
    const querySnapshot = await getDocs(favoritesQuery);
    
    if (querySnapshot.empty) {
      return { success: false, message: 'Favorite not found' };
    }

    // Delete all matching favorites (should only be one)
    const deletePromises = querySnapshot.docs.map(doc => 
      deleteDoc(doc.ref)
    );
    
    await Promise.all(deletePromises);
    
    return { success: true, message: 'Removed from favorites' };
  } catch (error) {
    console.error('Error removing from favorites:', error);
    return { success: false, message: 'Failed to remove from favorites' };
  }
};

/**
 * Check if a product is in user's favorites
 */
export const checkIfFavorite = async (userId, productId) => {
  try {
    const favoritesQuery = query(
      collection(db, 'favorites'),
      where('userId', '==', userId),
      where('productId', '==', productId)
    );
    
    const querySnapshot = await getDocs(favoritesQuery);
    return !querySnapshot.empty;
  } catch (error) {
    console.error('Error checking favorite status:', error);
    return false;
  }
};

/**
 * Get all favorites for a user
 */
export const getUserFavorites = async (userId) => {
  try {
    const favoritesQuery = query(
      collection(db, 'favorites'),
      where('userId', '==', userId)
    );
    
    const querySnapshot = await getDocs(favoritesQuery);
    const favorites = [];
    
    querySnapshot.forEach((doc) => {
      favorites.push({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate?.() || new Date()
      });
    });
    
    // Sort by most recently added
    favorites.sort((a, b) => b.createdAt - a.createdAt);
    
    return { success: true, favorites };
  } catch (error) {
    console.error('Error getting favorites:', error);
    return { success: false, favorites: [] };
  }
};

/**
 * Toggle favorite status (add if not favorite, remove if favorite)
 */
export const toggleFavorite = async (userId, product) => {
  try {
    const isFavorite = await checkIfFavorite(userId, product.id);
    
    if (isFavorite) {
      return await removeFromFavorites(userId, product.id);
    } else {
      return await addToFavorites(userId, product);
    }
  } catch (error) {
    console.error('Error toggling favorite:', error);
    return { success: false, message: 'Failed to update favorite' };
  }
};