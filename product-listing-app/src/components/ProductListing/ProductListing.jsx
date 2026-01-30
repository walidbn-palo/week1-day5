import { useState, useMemo } from 'react';
import SearchBar from './SearchBar';
import CategoryFilter from './CategoryFilter';
import ProductGrid from './ProductGrid';
import { products, categories } from '../../data/mockProducts';
import { filterProducts } from '../../utils/helpers';
import { useDebounce } from '../../hooks/useDebounce';

/**
 * Main product listing component with search and category filtering.
 * Manages search and filter state, applies debouncing, and displays filtered products.
 * 
 * @returns {JSX.Element} Product listing with search, filters, and grid
 */
const ProductListing = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  const filteredProducts = useMemo(() => {
    return filterProducts(products, debouncedSearchQuery, selectedCategory);
  }, [debouncedSearchQuery, selectedCategory]);

  /**
   * Clears the search query input.
   */
  const handleClearSearch = () => {
    setSearchQuery('');
  };

  return (
    <div className="space-y-6">
      {/* Search and Filter Section */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            onClear={handleClearSearch}
          />
          <div className="w-full md:w-auto">
            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />
          </div>
        </div>
        
        {/* Active Filters Display */}
        {(selectedCategory !== 'all' || debouncedSearchQuery) && (
          <div className="mt-4 flex items-center gap-2 text-sm text-gray-600">
            <span>Showing {filteredProducts.length} results</span>
            {selectedCategory !== 'all' && (
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                Category: {categories.find(c => c.id === selectedCategory)?.name}
              </span>
            )}
            {debouncedSearchQuery && (
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded">
                Search: "{debouncedSearchQuery}"
              </span>
            )}
          </div>
        )}
      </div>

      {/* Products Grid */}
      <ProductGrid products={filteredProducts} />
    </div>
  );
};

export default ProductListing;
