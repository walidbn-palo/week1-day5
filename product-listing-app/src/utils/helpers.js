/**
 * Filters products based on search query and category.
 * Searches across product name, description, tags, and SKU.
 * 
 * @param {Array<Object>} products - Array of product objects to filter
 * @param {string} searchQuery - Search query string
 * @param {string} category - Category to filter by ('all' for no category filter)
 * @returns {Array<Object>} Filtered array of products
 */
export const filterProducts = (products, searchQuery, category) => {
  let filtered = products;
  
  // Step 1: Filter by category first (if selected)
  if (category && category !== 'all') {
    filtered = filtered.filter(product => product.category === category);
  }
  
  // Step 2: Search within filtered results (if query exists)
  if (searchQuery && searchQuery.trim() !== '') {
    const query = searchQuery.toLowerCase().trim();
    
    filtered = filtered.filter(product => {
      const matchName = product.name.toLowerCase().includes(query);
      const matchDescription = product.description.toLowerCase().includes(query);
      const matchTags = product.tags?.some(tag => tag.toLowerCase().includes(query)) || false;
      const matchSKU = product.sku?.toLowerCase().includes(query) || false;
      
      return matchName || matchDescription || matchTags || matchSKU;
    });
  }
  
  return filtered;
};

/**
 * Calculates the total cost of all items in the cart.
 * 
 * @param {Array<Object>} cartItems - Array of cart item objects
 * @param {number} cartItems[].subtotal - Subtotal for each cart item
 * @returns {number} Total cost of all cart items
 */
export const calculateTotal = (cartItems) => {
  return cartItems.reduce((sum, item) => sum + item.subtotal, 0);
};

/**
 * Formats a number as a USD currency string.
 * 
 * @param {number} price - The price to format
 * @returns {string} Formatted price string (e.g., "$12.99")
 */
export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(price);
};
