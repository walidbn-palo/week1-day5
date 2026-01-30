import { useCart } from '../../hooks/useCart';
import { ShoppingCart } from 'lucide-react';

/**
 * Cart icon button with item count badge.
 * Displays the number of items in the cart as a badge overlay.
 * 
 * @param {Object} props - Component props
 * @param {Function} props.onClick - Callback function when cart icon is clicked
 * @returns {JSX.Element} Cart icon button component
 */
const CartIcon = ({ onClick }) => {
  const { itemCount } = useCart();

  return (
    <button
      onClick={onClick}
      className="relative p-2 text-gray-700 hover:text-blue-600 transition-colors"
      aria-label="Shopping cart"
    >
      <ShoppingCart size={24} />
      {itemCount > 0 && (
        <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
          {itemCount}
        </span>
      )}
    </button>
  );
};

export default CartIcon;
