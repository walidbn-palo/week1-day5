import { Search, X } from 'lucide-react';

/**
 * Search bar component with clear button.
 * Provides a text input for searching with search icon and optional clear button.
 * 
 * @param {Object} props - Component props
 * @param {string} props.value - Current search value
 * @param {Function} props.onChange - Callback function when search value changes
 * @param {Function} props.onClear - Callback function to clear the search
 * @param {string} [props.placeholder="Search products..."] - Placeholder text for the input
 * @returns {JSX.Element} Search bar component
 */
const SearchBar = ({ value, onChange, onClear, placeholder = "Search products..." }) => {
  return (
    <div className="relative w-full max-w-md">
      <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
        <Search size={20} />
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
      {value && (
        <button
          onClick={onClear}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
          aria-label="Clear search"
        >
          <X size={20} />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
