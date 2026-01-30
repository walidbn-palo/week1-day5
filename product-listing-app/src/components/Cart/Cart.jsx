import { useCart } from '../../hooks/useCart';
import CartItem from './CartItem';
import CartSummary from './CartSummary';
import { X, ShoppingBag } from 'lucide-react';

/**
 * Shopping cart sidebar component that displays cart items and summary.
 * Shows as a slide-out panel from the right side of the screen.
 * 
 * @param {Object} props - Component props
 * @param {boolean} props.isOpen - Whether the cart is currently open
 * @param {Function} props.onClose - Callback function to close the cart
 * @returns {JSX.Element|null} Cart sidebar component or null if closed
 */
const Cart = ({ isOpen, onClose }) => {
  const { cartItems, clearCart } = useCart();

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={onClose}
      ></div>

      {/* Cart Sidebar */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-xl z-50 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <ShoppingBag size={24} />
            Shopping Cart
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
            aria-label="Close cart"
          >
            <X size={24} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4">
          {cartItems.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag size={64} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500 text-lg">Your cart is empty</p>
              <p className="text-gray-400 text-sm mt-2">Add some products to get started</p>
            </div>
          ) : (
            <>
              {cartItems.map((item) => (
                <CartItem key={item.productId} item={item} />
              ))}
              {cartItems.length > 0 && (
                <button
                  onClick={clearCart}
                  className="w-full mt-4 text-red-600 hover:text-red-700 text-sm font-medium"
                >
                  Clear All Items
                </button>
              )}
            </>
          )}
        </div>

        {/* Cart Summary */}
        {cartItems.length > 0 && (
          <div className="p-4 border-t border-gray-200">
            <CartSummary />
          </div>
        )}
      </div>
    </>
  );
};

export default Cart;
