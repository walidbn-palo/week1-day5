import ProductCard from './ProductCard';

/**
 * Grid layout component for displaying product cards.
 * Shows a responsive grid of products or an empty state message.
 * 
 * @param {Object} props - Component props
 * @param {Array<Object>} props.products - Array of product objects to display
 * @returns {JSX.Element} Product grid component
 */
const ProductGrid = ({ products }) => {
  if (products.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No products found</p>
        <p className="text-gray-400 text-sm mt-2">Try adjusting your search or filter</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;
