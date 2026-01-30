# Product Listing Page - Requirements

## Project Overview
A product listing page that allows users to browse products, search, filter by category, and manage their shopping cart.

---

## User Stories

### US-001: Display Products
**As a** customer  
**I want to** view a list of available products  
**So that** I can browse and select items to purchase

#### Acceptance Criteria
- [ ] Products are displayed from mock data
- [ ] Each product card shows:
  - Product name
  - Product image
  - Product price
  - Product category
  - Product description (optional)
  - "Add to Cart" button
- [ ] Products are displayed in a responsive grid layout
- [ ] Product information is clearly visible and readable

---

### US-002: Search Products
**As a** customer  
**I want to** search for products by name or keywords  
**So that** I can quickly find specific items I'm looking for

#### Acceptance Criteria
- [ ] A search input field is prominently displayed at the top of the page
- [ ] Search is performed in real-time as the user types (debounced)
- [ ] Search is case-insensitive
- [ ] Search matches product name and description
- [ ] When a filter is active, search only applies to the filtered results
- [ ] Clear indication is shown when no products match the search query
- [ ] Search can be cleared/reset to show all products (or filtered products)
- [ ] Search results update dynamically without page reload

---

### US-003: Filter Products by Category
**As a** customer  
**I want to** filter products by category  
**So that** I can narrow down my choices and find relevant products faster

#### Acceptance Criteria
- [ ] Category filter options are displayed (dropdown, buttons, or sidebar)
- [ ] All available categories from mock data are shown
- [ ] User can select one category at a time
- [ ] An "All Categories" option is available to clear the filter
- [ ] Product list updates immediately when a category is selected
- [ ] Active filter is visually indicated
- [ ] Product count for each category is displayed (optional)
- [ ] When a filter is applied, it persists if the user performs a search

---

### US-004: Add Products to Cart
**As a** customer  
**I want to** add products to my shopping cart  
**So that** I can purchase multiple items

#### Acceptance Criteria
- [ ] Each product has a visible "Add to Cart" button
- [ ] Clicking "Add to Cart" adds the product with quantity 1 to the cart
- [ ] Visual feedback is provided when a product is added (notification, animation, etc.)
- [ ] If the product is already in the cart, quantity is incremented by 1
- [ ] Cart icon/indicator shows the total number of items in the cart
- [ ] Products can be added from both filtered and searched results

---

### US-005: Manage Cart Quantity
**As a** customer  
**I want to** adjust the quantity of products in my cart  
**So that** I can purchase the exact amount I need

#### Acceptance Criteria
- [ ] Cart displays all added products
- [ ] Each cart item shows:
  - Product name
  - Product image (optional)
  - Unit price
  - Quantity selector (increment/decrement buttons)
  - Subtotal (quantity × unit price)
- [ ] Increment button (+) increases quantity by 1
- [ ] Decrement button (-) decreases quantity by 1
- [ ] Quantity cannot be less than 1
- [ ] If quantity reaches 0, product is removed from cart (or disabled decrement)
- [ ] Remove/delete button is available to remove item completely
- [ ] Quantity can be edited directly (text input with validation)
- [ ] All calculations update in real-time

---

### US-006: View Cart Total
**As a** customer  
**I want to** see the total cost of items in my cart  
**So that** I know how much I will spend

#### Acceptance Criteria
- [ ] Cart displays a subtotal for each product line (quantity × unit price)
- [ ] Cart displays the grand total for all items
- [ ] Calculations:
  - Subtotal = Unit Price × Quantity (per product)
  - Total = Sum of all subtotals
- [ ] Prices are formatted correctly (currency symbol, decimal places)
- [ ] Total updates automatically when quantities change
- [ ] Total updates automatically when products are added or removed
- [ ] Cart is empty state displays "Your cart is empty" or similar message

---

### US-007: Search on Filtered Results
**As a** customer  
**I want to** search within filtered products  
**So that** I can find specific items within a category

#### Acceptance Criteria
- [ ] When a category filter is active, search applies only to filtered products
- [ ] User can see which filter is active while searching
- [ ] Search results respect the active category filter
- [ ] Both filter and search can be cleared independently
- [ ] Clear indication when both search and filter are active
- [ ] Appropriate message shown when no results match both filter and search

---

## Mock Data Structure

### Product Object
```json
{
  "id": "string | number",
  "name": "string",
  "description": "string",
  "price": "number",
  "category": "string",
  "image": "string (URL or path)",
  "inStock": "boolean (optional)"
}
```

### Cart Item Object
```json
{
  "productId": "string | number",
  "name": "string",
  "price": "number",
  "quantity": "number",
  "subtotal": "number",
  "image": "string (optional)"
}
```

---

## Technical Notes

### State Management
- Product list state
- Filtered products state
- Search query state
- Active category filter state
- Cart items state
- Cart total state

### Performance Considerations
- Debounce search input (300-500ms)
- Memoize filtered/searched results
- Optimize re-renders when cart updates

### Accessibility
- Keyboard navigation support
- ARIA labels for buttons and inputs
- Focus management
- Screen reader friendly messages

---

## Component Structure & Architecture

### Folder Structure

```
src/
├── components/
│   ├── ProductListing/
│   │   ├── ProductListing.jsx          # Main container component
│   │   ├── ProductListing.css
│   │   ├── ProductGrid/
│   │   │   ├── ProductGrid.jsx         # Grid layout container
│   │   │   └── ProductGrid.css
│   │   ├── ProductCard/
│   │   │   ├── ProductCard.jsx         # Individual product card
│   │   │   └── ProductCard.css
│   │   ├── SearchBar/
│   │   │   ├── SearchBar.jsx           # Search input component
│   │   │   └── SearchBar.css
│   │   └── CategoryFilter/
│   │       ├── CategoryFilter.jsx      # Category filter component
│   │       └── CategoryFilter.css
│   ├── Cart/
│   │   ├── Cart.jsx                    # Cart container component
│   │   ├── Cart.css
│   │   ├── CartItem/
│   │   │   ├── CartItem.jsx            # Individual cart item
│   │   │   └── CartItem.css
│   │   ├── CartSummary/
│   │   │   ├── CartSummary.jsx         # Cart totals display
│   │   │   └── CartSummary.css
│   │   └── CartIcon/
│   │       ├── CartIcon.jsx            # Cart icon with badge
│   │       └── CartIcon.css
│   ├── common/
│   │   ├── Button/
│   │   │   ├── Button.jsx              # Reusable button component
│   │   │   └── Button.css
│   │   ├── QuantitySelector/
│   │   │   ├── QuantitySelector.jsx    # Quantity +/- controls
│   │   │   └── QuantitySelector.css
│   │   └── EmptyState/
│   │       ├── EmptyState.jsx          # No results/empty cart message
│   │       └── EmptyState.css
├── data/
│   └── mockProducts.js                 # Mock product data
├── hooks/
│   ├── useCart.js                      # Custom hook for cart logic
│   ├── useProductFilter.js             # Custom hook for filtering
│   └── useSearch.js                    # Custom hook for search with debounce
├── context/
│   └── CartContext.jsx                 # Cart state management context
├── utils/
│   ├── calculateTotal.js               # Helper for price calculations
│   └── filterProducts.js               # Helper for filtering/searching
└── App.jsx                             # Main app component
```

---

### Component Hierarchy

```
App
├── CartIcon
└── ProductListing
    ├── SearchBar
    ├── CategoryFilter
    ├── ProductGrid
    │   └── ProductCard (multiple instances)
    │       └── Button (Add to Cart)
    └── Cart
        ├── CartItem (multiple instances)
        │   └── QuantitySelector
        └── CartSummary
```

---

### Main Components

#### 1. **ProductListing** (Container Component)
**Responsibility:** Main orchestrator for the product listing page
- Manages overall layout
- Coordinates search, filter, and product display
- Passes data and handlers to child components

**Props:** None (uses context/hooks)

**State:**
- `searchQuery` - Current search term
- `selectedCategory` - Active category filter
- `filteredProducts` - Computed list based on search/filter

---

#### 2. **SearchBar**
**Responsibility:** Handle product search input
- Render search input field
- Debounce user input
- Emit search query changes

**Props:**
- `value` - Current search query
- `onChange` - Handler for search input
- `onClear` - Handler to clear search
- `placeholder` - Search input placeholder

---

#### 3. **CategoryFilter**
**Responsibility:** Display and handle category filtering
- Render category options (dropdown, buttons, or tabs)
- Highlight active category
- Emit category selection changes

**Props:**
- `categories` - Array of available categories
- `selectedCategory` - Currently active category
- `onSelectCategory` - Handler for category change
- `productCounts` - Optional: products per category

---

#### 4. **ProductGrid**
**Responsibility:** Layout container for product cards
- Render responsive grid layout
- Handle empty states
- Display loading states (optional)

**Props:**
- `products` - Array of products to display
- `onAddToCart` - Handler to add product to cart

---

#### 5. **ProductCard**
**Responsibility:** Display individual product information
- Show product image, name, price, category
- Render "Add to Cart" button
- Handle add to cart action

**Props:**
- `product` - Product object with all details
- `onAddToCart` - Handler to add this product to cart

---

#### 6. **Cart**
**Responsibility:** Display shopping cart
- Show all cart items
- Display cart summary
- Handle cart visibility (sidebar/modal/page)

**Props:** None (uses CartContext)

**State/Context:**
- `cartItems` - Array of items in cart
- `total` - Calculated grand total

---

#### 7. **CartItem**
**Responsibility:** Display individual cart item
- Show product details in cart
- Render quantity selector
- Calculate and display subtotal
- Handle remove item action

**Props:**
- `item` - Cart item object
- `onUpdateQuantity` - Handler to change quantity
- `onRemove` - Handler to remove item

---

#### 8. **CartSummary**
**Responsibility:** Display cart totals
- Show subtotal breakdown
- Display grand total
- Render checkout button (optional)

**Props:**
- `items` - Array of cart items
- `total` - Grand total amount

---

#### 9. **QuantitySelector**
**Responsibility:** Quantity increment/decrement controls
- Render +/- buttons
- Display current quantity
- Handle quantity validation

**Props:**
- `quantity` - Current quantity
- `onIncrement` - Handler to increase quantity
- `onDecrement` - Handler to decrease quantity
- `min` - Minimum allowed quantity (default: 1)
- `max` - Maximum allowed quantity (optional)

---

#### 10. **CartIcon**
**Responsibility:** Display cart icon with item count
- Show cart icon in header/navigation
- Display badge with item count
- Toggle cart visibility

**Props:**
- `itemCount` - Total number of items in cart
- `onClick` - Handler to open cart

---

### Data Flow Architecture

#### State Management Strategy: **Context API + Custom Hooks**

```
┌─────────────────────────────────────────────────────────┐
│                     CartContext                          │
│  - cartItems: []                                         │
│  - addToCart(product)                                    │
│  - updateQuantity(productId, quantity)                   │
│  - removeFromCart(productId)                             │
│  - clearCart()                                           │
│  - total: calculated value                               │
└─────────────────────────────────────────────────────────┘
                            │
                            │ provides
                            ▼
┌─────────────────────────────────────────────────────────┐
│                      App Component                       │
└─────────────────────────────────────────────────────────┘
                            │
                            │
            ┌───────────────┴───────────────┐
            ▼                               ▼
    ┌───────────────┐              ┌──────────────┐
    │   CartIcon    │              │  ProductList │
    │ (consumes     │              │  (local state)│
    │  context)     │              └───────┬──────┘
    └───────────────┘                      │
                                           │
                      ┌────────────────────┼────────────────┐
                      ▼                    ▼                ▼
              ┌──────────────┐    ┌──────────────┐  ┌──────────┐
              │  SearchBar   │    │CategoryFilter│  │ProductGrid│
              └──────────────┘    └──────────────┘  └─────┬────┘
                      │                    │                │
                      └────────────────────┼────────────────┘
                                           ▼
                                  ┌────────────────┐
                                  │ FilteredProducts│
                                  │  (computed)     │
                                  └────────┬───────┘
                                           │
                                           ▼
                                  ┌────────────────┐
                                  │  ProductCard   │
                                  │  (multiple)    │
                                  └────────┬───────┘
                                           │
                                           │ addToCart()
                                           ▼
                                  ┌────────────────┐
                                  │  CartContext   │
                                  └────────────────┘
```

---

### Data Flow Details

#### 1. **Product Display Flow**
```
mockProducts.js → ProductListing (state) → ProductGrid → ProductCard → Display
```

#### 2. **Search Flow**
```
User Input → SearchBar → ProductListing (searchQuery state)
    ↓
useSearch hook (debounce) → filterProducts() → filteredProducts
    ↓
ProductGrid (re-renders with filtered data)
```

#### 3. **Filter Flow**
```
User Selection → CategoryFilter → ProductListing (selectedCategory state)
    ↓
useProductFilter hook → filterProducts() → filteredProducts
    ↓
ProductGrid (re-renders with filtered data)
```

#### 4. **Combined Search + Filter Flow**
```
searchQuery + selectedCategory
    ↓
filterProducts(products, searchQuery, selectedCategory)
    ↓
1. Filter by category (if selected)
2. Then search within filtered results
    ↓
ProductGrid (displays final filtered/searched results)
```

#### 5. **Add to Cart Flow**
```
ProductCard (Add to Cart button) → onAddToCart handler
    ↓
CartContext.addToCart(product)
    ↓
1. Check if product exists in cart
2. If yes: increment quantity
3. If no: add new item with quantity = 1
    ↓
CartContext updates cartItems state
    ↓
Cart and CartIcon components re-render
```

#### 6. **Update Quantity Flow**
```
CartItem (QuantitySelector) → onIncrement/onDecrement
    ↓
CartContext.updateQuantity(productId, newQuantity)
    ↓
1. Validate quantity (min: 1)
2. Update item quantity in cartItems
3. Recalculate subtotal and total
    ↓
Cart and CartSummary re-render with new values
```

#### 7. **Total Calculation Flow**
```
cartItems (in CartContext)
    ↓
useEffect or useMemo hook
    ↓
calculateTotal(cartItems)
    ↓
For each item: subtotal = quantity × price
Sum all subtotals = grand total
    ↓
Return total value
    ↓
Display in CartSummary
```

---

### Custom Hooks

#### **useCart**
```javascript
// Encapsulates cart logic
const { 
  cartItems, 
  addToCart, 
  updateQuantity, 
  removeFromCart, 
  total 
} = useCart();
```

#### **useSearch**
```javascript
// Handles search with debouncing
const { searchQuery, setSearchQuery, debouncedSearch } = useSearch(delay);
```

#### **useProductFilter**
```javascript
// Combines search and filter logic
const filteredProducts = useProductFilter(products, searchQuery, category);
```

---

### Key Interactions

1. **Search + Filter Priority:**
   - Filter first (by category)
   - Then search within filtered results
   - This ensures search respects active filters

2. **Cart State Persistence:**
   - All cart operations go through CartContext
   - Single source of truth for cart data
   - Automatic recalculation of totals

3. **Performance Optimization:**
   - Debounce search input (300-500ms)
   - Memoize filtered products calculation
   - Use React.memo for ProductCard components
   - Optimize Cart re-renders with useMemo for total calculation

---

## Out of Scope (Future Enhancements)
- User authentication
- Persistent cart (local storage/database)
- Product detail page
- Checkout process
- Multi-category filtering
- Price range filter
- Sort functionality (price, name, etc.)
- Pagination or infinite scroll
- Product ratings and reviews
