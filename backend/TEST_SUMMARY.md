# Backend Testing Summary

## Test Infrastructure

### Configuration
- **Jest Config**: [`jest.config.js`](jest.config.js)
  - 90% coverage threshold
  - Node environment
  - MongoDB Memory Server integration
  - Automatic cleanup after tests

### Environment Setup
- **Test Environment**: [`.env.test`](.env.test)
- **Setup Files**:
  - [`tests/setupEnv.js`](tests/setupEnv.js) - Loads test environment variables
  - [`tests/setup.js`](tests/setup.js) - MongoDB Memory Server lifecycle management

### Test Utilities
- [`tests/utils/testHelpers.js`](tests/utils/testHelpers.js)
  - `createTestUser()` - Create test customer
  - `createTestAdmin()` - Create test admin
  - `generateToken()` - Generate JWT tokens
  - `createTestProduct()` - Create test products
  - `createTestProducts()` - Create multiple products
  - `getAuthHeader()` - Get authorization header

## Test Suites

### 1. Authentication Tests ([`tests/auth.test.js`](tests/auth.test.js))
- User registration (signup)
- User login with valid/invalid credentials
- Token validation
- Duplicate email prevention
- Required field validation
- Language preference in user object

### 2. Product Tests ([`tests/product.test.js`](tests/product.test.js))
- Get all products with pagination
- Filter by category, price range, search
- Get product by ID
- Create product (admin only)
- Update product (admin only)
- Delete product (admin only)
- Authorization checks

### 3. Cart Tests ([`tests/cart.test.js`](tests/cart.test.js))
- Get cart items
- Add items to cart
- Update cart item quantity
- Remove items from cart
- Clear entire cart
- Duplicate item handling

### 4. Wishlist Tests ([`tests/wishlist.test.js`](tests/wishlist.test.js))
- Get wishlist items
- Add products to wishlist
- Remove products from wishlist
- Clear wishlist
- Duplicate prevention

### 5. Order Tests ([`tests/order.test.js`](tests/order.test.js))
- Create orders
- Stock reduction on order
- Cart clearing after checkout
- Insufficient stock prevention
- Empty cart validation
- Shipping address validation
- Product status updates (inactive when stock = 0)
- Get user orders
- Get order by ID
- Update order status (admin only)
- Authorization checks

### 6. User Profile Tests ([`tests/user.test.js`](tests/user.test.js))
- Get user profile
- Update profile information
- Change password
- Update language preference
- Language validation

### 7. Admin Tests ([`tests/admin.test.js`](tests/admin.test.js))
- Dashboard statistics
- Product management (CRUD)
- Stock updates
- Toggle featured/trending status
- Toggle product status
- Authorization enforcement
- Regular user access prevention

### 8. Health Check Test ([`tests/health.test.js`](tests/health.test.js))
- API health endpoint

## NPM Scripts

```bash
npm test              # Run all tests
npm run test:watch    # Watch mode
npm run test:coverage # Generate coverage report
```

## Test Coverage Goals

- **Branches**: 90%
- **Functions**: 90%
- **Lines**: 90%
- **Statements**: 90%

## Key Features Tested

✅ Authentication & Authorization
✅ JWT Token Management
✅ Role-based Access Control (Customer/Admin)
✅ CRUD Operations
✅ Input Validation
✅ Error Handling
✅ Stock Management
✅ Cart & Wishlist Operations
✅ Order Processing
✅ User Profile Management
✅ Language Preferences
✅ Admin Dashboard
✅ Product Management

## Fixes Applied

1. **Product Model Compatibility**
   - Changed `reviews` from number to array
   - Fixed category enum value (Men → men)

2. **Auth Middleware Messages**
   - Updated error messages to match test expectations
   - Standardized admin authorization messages

## Running Tests

1. Ensure MongoDB Memory Server is installed
2. Run `npm test` from backend directory
3. Tests run sequentially (--runInBand) to avoid conflicts
4. Automatic database cleanup after each test