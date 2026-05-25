# Retail Ordering Web - Cart & Checkout Management

A modern, responsive Angular 18 e-commerce application with complete cart and checkout management functionality.

## Features

### Shopping Cart Management
- Add products to cart
- Remove products from cart
- Update product quantity with +/- controls
- Automatic subtotal and total price calculation
- Cart item count display in navbar
- Empty cart message when no products exist
- Local storage persistence for cart data

### Checkout Process
- Delivery address form with Reactive Forms
- Comprehensive form validation:
  - Name (min 3 characters)
  - Phone number (10 digits)
  - Address (min 10 characters)
  - City, State, Pincode
- Order summary section
- Multiple payment options:
  - Cash on Delivery
  - UPI (with UPI ID validation)
  - Card Payment (with card number, expiry, CVV validation)
- Place Order button with loading state
- Success message after placing order

### Order Confirmation
- Order details display
- Delivery address information
- Order items with quantities and prices
- Payment method display
- Order totals (subtotal, shipping, tax, final total)
- Continue shopping and view orders options

## Technology Stack

- **Angular 18** - Frontend framework
- **TypeScript** - Type-safe JavaScript
- **Angular Material** - UI component library
- **Bootstrap 5** - CSS framework for responsive design
- **Angular HttpClient** - API communication
- **Reactive Forms** - Form handling and validation
- **Angular Routing** - Client-side routing
- **Standalone Components** - Modern Angular architecture

## Project Structure

```
src/app
├── components
│   ├── cart                    # Cart display component
│   ├── cart-item               # Individual cart item component
│   ├── checkout                # Checkout form component
│   └── order-summary           # Order summary component
├── services
│   ├── cart.service.ts         # Cart management service
│   └── order.service.ts        # Order management service
├── models
│   ├── cart.model.ts           # Cart-related interfaces
│   └── order.model.ts          # Order-related interfaces
├── pages
│   ├── cart-page               # Cart page wrapper
│   ├── checkout-page           # Checkout page wrapper
│   ├── order-confirmation      # Order confirmation page
│   └── products-page           # Products listing page
├── shared
│   ├── navbar                  # Navigation bar component
│   ├── footer                  # Footer component
│   ├── loading-spinner         # Loading spinner component
│   └── toast                   # Toast notification component
├── app.routes.ts               # Application routing configuration
├── app.component.ts            # Root component
└── main.ts                     # Application bootstrap
```

## API Integration

The application uses Angular HttpClient for API communication:

### Cart APIs
- `POST /api/cart/add` - Add product to cart
- `PUT /api/cart/update` - Update cart item quantity
- `DELETE /api/cart/remove` - Remove item from cart

### Order APIs
- `POST /api/orders` - Create new order
- `GET /api/orders/:id` - Get order details
- `GET /api/orders` - Get all orders

**Note:** The application includes mock data and local storage fallback for development without a backend.

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Run tests:**
   ```bash
   npm test
   ```

## Usage

### Browse Products
- Navigate to the products page to view available products
- Click "Add to Cart" to add products to your shopping cart

### Manage Cart
- Navigate to the cart page to view your cart items
- Use +/- buttons to adjust quantities
- Click "Remove" to delete items from cart
- View subtotal and total amounts
- Click "Proceed to Checkout" when ready

### Checkout
- Fill in the delivery address form
- All fields are validated before submission
- Select your preferred payment method
- Review order summary
- Click "Place Order" to complete the purchase

### Order Confirmation
- View order details after successful placement
- See delivery address and payment information
- Review ordered items and totals
- Continue shopping or view your orders

## Responsive Design

The application is fully responsive and works on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## Form Validation

### Delivery Address Form
- **Name:** Required, minimum 3 characters
- **Phone:** Required, exactly 10 digits
- **Address:** Required, minimum 10 characters
- **City:** Required
- **State:** Required
- **Pincode:** Required, exactly 6 digits

### Payment Validation
- **UPI:** Valid email format for UPI ID
- **Card Number:** Exactly 16 digits
- **Card Expiry:** MM/YY format
- **CVV:** 3 or 4 digits

## State Management

- Cart data is persisted in localStorage
- Cart state is managed using RxJS BehaviorSubject
- Automatic cart total calculations
- Real-time cart item count updates in navbar

## Error Handling

- API errors are caught and logged
- User-friendly error messages displayed
- Loading states for all async operations
- Toast notifications for user feedback

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Notes

- All components use Angular standalone architecture
- TypeScript strict mode enabled
- Reactive Forms for form handling
- Material Design components for UI
- SCSS for styling with responsive design

## Future Enhancements

- User authentication
- Order history page
- Product search and filtering
- Product categories
- Wishlist functionality
- Multiple shipping addresses
- Order tracking
- Payment gateway integration
- Email notifications

## License

This project is for demonstration purposes.
