import { createContext, useState, useMemo } from 'react';

const CartContext = createContext();

// Export for useCart hook
export { CartContext };

/**
 * Cart provider component that manages the shopping cart state and operations.
 * Wraps the application to provide cart functionality throughout the component tree.
 * 
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components to be wrapped by the provider
 * @returns {JSX.Element} CartContext Provider with cart state and operations
 */
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  /**
   * Adds a product to the cart or increments its quantity if already present.
   * 
   * @param {Object} product - The product to add
   * @param {string|number} product.id - Product identifier
   * @param {string} product.name - Product name
   * @param {number} product.price - Product price
   * @param {string} product.image - Product image URL
   * @param {string} product.category - Product category
   */
  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.productId === product.id);
      
      if (existingItem) {
        // Increment quantity if product already in cart
        return prevItems.map((item) =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + 1, subtotal: (item.quantity + 1) * item.price }
            : item
        );
      } else {
        // Add new product to cart
        return [
          ...prevItems,
          {
            productId: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            subtotal: product.price,
            image: product.image,
            category: product.category
          }
        ];
      }
    });
  };

  /**
   * Updates the quantity of a specific product in the cart.
   * 
   * @param {string|number} productId - The ID of the product to update
   * @param {number} newQuantity - The new quantity (must be >= 1)
   */
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return;
    
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.productId === productId
          ? { ...item, quantity: newQuantity, subtotal: newQuantity * item.price }
          : item
      )
    );
  };

  /**
   * Removes a product from the cart.
   * 
   * @param {string|number} productId - The ID of the product to remove
   */
  const removeFromCart = (productId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.productId !== productId));
  };

  /**
   * Removes all items from the cart.
   */
  const clearCart = () => {
    setCartItems([]);
  };

  const total = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.subtotal, 0);
  }, [cartItems]);

  const itemCount = useMemo(() => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  }, [cartItems]);

  const value = {
    cartItems,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    total,
    itemCount
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
