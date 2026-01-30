import { X } from 'lucide-react';

/**
 * Category filter component displaying clickable category chips.
 * Shows all available categories with visual indication of the selected category.
 * 
 * @param {Object} props - Component props
 * @param {Array<Object>} props.categories - Array of category objects
 * @param {string} props.categories[].id - Category identifier
 * @param {string} props.categories[].name - Category display name
 * @param {string} props.selectedCategory - Currently selected category ID
 * @param {Function} props.onSelectCategory - Callback function when a category is selected
 * @returns {JSX.Element} Category filter component
 */
const CategoryFilter = ({ categories, selectedCategory, onSelectCategory }) => {
  return (
    <div className="flex flex-wrap gap-2 items-center">
      {categories.map((category) => (
        <div
          key={category.id}
          className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 cursor-pointer ${
            selectedCategory === category.id
              ? 'bg-blue-600 text-white'
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
          }`}
          onClick={() => onSelectCategory(category.id)}
        >
          <span>{category.name}</span>
          {selectedCategory === category.id && category.id !== 'all' && (
            <button
              className="ml-1 p-0.5 hover:bg-blue-500 rounded-full transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                onSelectCategory('all');
              }}
              aria-label="Clear filter"
            >
              <X size={18} className="stroke-current" />
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default CategoryFilter;
