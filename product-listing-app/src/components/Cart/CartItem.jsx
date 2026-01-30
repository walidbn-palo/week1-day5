import { useCart } from '../../hooks/useCart';
import { formatPrice } from '../../utils/helpers';
import QuantitySelector from '../common/QuantitySelector';
import { Trash2 } from 'lucide-react';

/**
 * Displays a single item in the shopping cart with quantity controls.
 * 
 * @param {Object} props - Component props
 * @param {Object} props.item - Cart item object
 * @param {string|number} props.item.productId - Product identifier
 * @param {string} props.item.name - Product name
 * @param {string} props.item.image - Product image URL
 * @param {string} props.item.category - Product category
 * @param {number} props.item.price - Product unit price
 * @param {number} props.item.quantity - Current quantity in cart
 * @param {number} props.item.subtotal - Total price for this item
 * @returns {JSX.Element} Cart item component
 */
const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  /**
   * Increases the quantity of the cart item by 1.
   */
  const handleIncrement = () => {
    updateQuantity(item.productId, item.quantity + 1);
  };

  /**
   * Decreases the quantity of the cart item by 1 if quantity is greater than 1.
   */
  const handleDecrement = () => {
    if (item.quantity > 1) {
      updateQuantity(item.productId, item.quantity - 1);
    }
  };

  /**
   * Removes the item from the cart.
   */
  const handleRemove = () => {
    removeFromCart(item.productId);
  };

  return (
    <div className="flex items-center gap-4 py-4 border-b border-gray-200">
      <img
        src={item.image}
        alt={item.name}
        className="w-20 h-20 object-cover rounded"
      />
      <div className="flex-1">
        <h4 className="font-semibold text-gray-900">{item.name}</h4>
        <p className="text-sm text-gray-500">{item.category}</p>
        <p className="text-sm text-gray-600 mt-1">{formatPrice(item.price)} each</p>
      </div>
      <div className="flex flex-col items-end gap-2">
        <QuantitySelector
          quantity={item.quantity}
          onIncrement={handleIncrement}
          onDecrement={handleDecrement}
        />
        <p className="font-bold text-blue-600">{formatPrice(item.subtotal)}</p>
      </div>
      <button
        onClick={handleRemove}
        className="text-red-500 hover:text-red-700 transition-colors"
        aria-label="Remove item"
      >
        <Trash2 size={20} />
      </button>
    </div>
  );
};

export default CartItem;
