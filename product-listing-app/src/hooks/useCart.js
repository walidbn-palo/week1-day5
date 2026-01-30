import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

/**
 * Custom hook to access the cart context.
 * Provides access to cart state and operations (addToCart, updateQuantity, removeFromCart, etc.).
 * 
 * @returns {Object} Cart context object containing cartItems, addToCart, updateQuantity, removeFromCart, clearCart, total, and itemCount
 * @throws {Error} If used outside of CartProvider
 */
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};
