import { useCart } from '../../hooks/useCart';
import { formatPrice } from '../../utils/helpers';

/**
 * Displays the cart summary with total items, total cost, and checkout button.
 * 
 * @returns {JSX.Element} Cart summary component
 */
const CartSummary = () => {
  const { total, itemCount } = useCart();

  return (
    <div className="bg-gray-50 p-4 rounded-lg">
      <div className="flex justify-between items-center mb-2">
        <span className="text-gray-600">Items:</span>
        <span className="font-semibold">{itemCount}</span>
      </div>
      <div className="flex justify-between items-center text-lg font-bold border-t pt-2">
        <span>Total:</span>
        <span className="text-blue-600">{formatPrice(total)}</span>
      </div>
      <button className="w-full mt-4 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
        Proceed to Checkout
      </button>
    </div>
  );
};

export default CartSummary;
