import { Plus, Minus } from 'lucide-react';

/**
 * Quantity selector component with increment and decrement buttons.
 * Displays a numeric value with buttons to increase or decrease it.
 * 
 * @param {Object} props - Component props
 * @param {number} props.quantity - Current quantity value
 * @param {Function} props.onIncrement - Callback function to increment quantity
 * @param {Function} props.onDecrement - Callback function to decrement quantity
 * @param {number} [props.min=1] - Minimum allowed quantity value
 * @returns {JSX.Element} Quantity selector component
 */
const QuantitySelector = ({ quantity, onIncrement, onDecrement, min = 1 }) => {
  return (
    <div className="flex items-center space-x-2">
      <button
        onClick={onDecrement}
        disabled={quantity <= min}
        className="p-1 rounded-md bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        aria-label="Decrease quantity"
      >
        <Minus size={16} />
      </button>
      <span className="w-12 text-center font-semibold">{quantity}</span>
      <button
        onClick={onIncrement}
        className="p-1 rounded-md bg-gray-200 hover:bg-gray-300 transition-colors"
        aria-label="Increase quantity"
      >
        <Plus size={16} />
      </button>
    </div>
  );
};

export default QuantitySelector;
