import { useState } from 'react';
import { CartProvider } from './context/CartContext';
import ProductListing from './components/ProductListing/ProductListing';
import Cart from './components/Cart/Cart';
import CartIcon from './components/Cart/CartIcon';

/**
 * Main application component that provides the product store interface.
 * Manages cart visibility state and renders the product listing and cart components.
 * 
 * @returns {JSX.Element} The main application layout with header, product listing, and cart
 */
function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  /**
   * Toggles the cart sidebar open/close state.
   */
  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm sticky top-0 z-30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Product Store</h1>
                <p className="text-sm text-gray-500">Find your perfect products</p>
              </div>
              <CartIcon onClick={toggleCart} />
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <ProductListing />
        </main>

        {/* Cart Sidebar */}
        <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      </div>
    </CartProvider>
  );
}

export default App;
