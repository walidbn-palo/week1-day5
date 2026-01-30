import { useCart } from '../../hooks/useCart';
import { formatPrice } from '../../utils/helpers';
import { ShoppingCart } from 'lucide-react';

/**
 * Product card component displaying product details and add-to-cart button.
 * Shows product image, name, description, price, and stock status.
 * 
 * @param {Object} props - Component props
 * @param {Object} props.product - Product object
 * @param {string|number} props.product.id - Product identifier
 * @param {string} props.product.name - Product name
 * @param {string} props.product.description - Product description
 * @param {number} props.product.price - Product price
 * @param {string} props.product.image - Product image URL
 * @param {string} props.product.category - Product category
 * @param {boolean} props.product.inStock - Whether product is in stock
 * @returns {JSX.Element} Product card component
 */
const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  /**
   * Handles adding the product to the shopping cart.
   */
  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative h-48 bg-gray-200">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        {!product.inStock && (
          <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-semibold">
            Out of Stock
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="text-xs text-gray-500 uppercase mb-1">{product.category}</div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-blue-600">{formatPrice(product.price)}</span>
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            <ShoppingCart size={18} />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
