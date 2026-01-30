# Product Listing App

A modern e-commerce product listing page built with React, Vite, and Tailwind CSS.

## Features

✨ **Product Display**
- Grid layout of products with images, names, prices, and descriptions
- 12 mock products across 4 categories

🔍 **Search Functionality**
- Real-time search with debouncing (300ms)
- Search across product names, descriptions, tags, and SKUs
- Case-insensitive matching

🏷️ **Category Filtering**
- Filter products by category (Electronics, Clothing, Home & Garden, Sports & Outdoors)
- View all categories or filter by specific category
- Search applies to filtered results

🛒 **Shopping Cart**
- Add products to cart with one click
- Increment/decrement quantity with +/- buttons
- Real-time subtotal and total calculation
- Remove items from cart
- Clear all items
- Cart sidebar with item count badge
- Persistent cart state across the session

## Tech Stack

- **React 19** - UI framework
- **Vite 7** - Build tool and dev server
- **Tailwind CSS 3** - Utility-first CSS framework
- **Lucide React** - Icon library
- **Context API** - State management for cart

## Project Structure

```
product-listing-app/
├── src/
│   ├── components/
│   │   ├── Cart/
│   │   │   ├── Cart.jsx              # Main cart sidebar
│   │   │   ├── CartIcon.jsx          # Cart icon with badge
│   │   │   ├── CartItem.jsx          # Individual cart item
│   │   │   └── CartSummary.jsx       # Cart totals
│   │   ├── ProductListing/
│   │   │   ├── ProductListing.jsx    # Main container
│   │   │   ├── SearchBar.jsx         # Search input
│   │   │   ├── CategoryFilter.jsx    # Category buttons
│   │   │   ├── ProductGrid.jsx       # Grid layout
│   │   │   └── ProductCard.jsx       # Product card
│   │   └── common/
│   │       └── QuantitySelector.jsx  # Quantity controls
│   ├── context/
│   │   └── CartContext.jsx           # Cart state management
│   ├── data/
│   │   └── mockProducts.js           # Mock product data
│   ├── hooks/
│   │   └── useDebounce.js            # Debounce hook
│   ├── utils/
│   │   └── helpers.js                # Helper functions
│   ├── App.jsx                       # Main app component
│   ├── main.jsx                      # Entry point
│   └── index.css                     # Global styles
├── public/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Navigate to the project directory:
```bash
cd product-listing-app
```

2. Install dependencies (if not already installed):
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:5173/
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## How It Works

### Data Flow

1. **Product Display**: Products are loaded from `mockProducts.js` and displayed in a responsive grid
2. **Search**: User input is debounced and filters products by name, description, tags, and SKU
3. **Filter**: Category filter is applied first, then search filters within those results
4. **Cart**: CartContext manages cart state using React Context API
   - `addToCart()` - Adds product or increments quantity
   - `updateQuantity()` - Changes item quantity
   - `removeFromCart()` - Removes item from cart
   - `total` - Calculated from all subtotals
   - `itemCount` - Sum of all quantities

### Key Features Implementation

#### Search with Filter
When a category filter is active, search only applies to products in that category:
```javascript
// 1. Filter by category first
// 2. Then search within filtered results
filterProducts(products, searchQuery, selectedCategory)
```

#### Cart Calculations
```javascript
// Subtotal per item
subtotal = quantity × unitPrice

// Grand total
total = sum of all subtotals
```

## Mock Data

The app includes 12 sample products:
- **Electronics** (4): Headphones, Phone Stand, USB Cable, Mouse
- **Clothing** (3): T-Shirt, Jeans, Backpack
- **Home & Garden** (2): Coffee Maker, Desk Lamp
- **Sports & Outdoors** (3): Running Shoes, Yoga Mat, Water Bottle

All product images are sourced from Unsplash.

## Future Enhancements

- [ ] Local storage for cart persistence
- [ ] Product detail view
- [ ] Sort functionality (price, name)
- [ ] Price range filter
- [ ] Pagination or infinite scroll
- [ ] Product ratings and reviews
- [ ] Checkout process
- [ ] User authentication
- [ ] Wishlist functionality

##License

MIT

## Author

Created as part of the Onboarding Day 5 project.
