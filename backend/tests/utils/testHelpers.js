const jwt = require('jsonwebtoken');
const User = require('../../models/User');
const Product = require('../../models/Product');

/**
 * Create a test user
 */
const createTestUser = async (userData = {}) => {
  const defaultUser = {
    name: 'Test User',
    email: 'test@example.com',
    password: 'password123',
    role: 'customer',
  };

  const user = await User.create({ ...defaultUser, ...userData });
  return user;
};

/**
 * Create a test admin user
 */
const createTestAdmin = async (userData = {}) => {
  return createTestUser({ ...userData, role: 'admin' });
};

/**
 * Generate JWT token for a user
 */
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET || 'test-secret', {
    expiresIn: '30d',
  });
};

/**
 * Create a test product
 */
const createTestProduct = async (productData = {}) => {
  const defaultProduct = {
    name: 'Test Product',
    brand: 'Test Brand',
    description: 'Test description',
    category: 'men',
    subcategory: 'Shirts',
    price: 999,
    discount: 10,
    rating: 4.5,
    reviews: [],
    stock: 50,
    sizes: ['S', 'M', 'L'],
    colors: ['Black', 'White'],
    images: ['https://via.placeholder.com/400'],
    material: 'Cotton',
    careInstructions: 'Machine wash',
  };

  const product = await Product.create({ ...defaultProduct, ...productData });
  return product;
};

/**
 * Create multiple test products
 */
const createTestProducts = async (count = 5) => {
  const products = [];
  for (let i = 0; i < count; i++) {
    const product = await createTestProduct({
      name: `Test Product ${i + 1}`,
      price: 1000 + i * 100,
    });
    products.push(product);
  }
  return products;
};

/**
 * Get auth header with token
 */
const getAuthHeader = (token) => {
  return { Authorization: `Bearer ${token}` };
};

module.exports = {
  createTestUser,
  createTestAdmin,
  generateToken,
  createTestProduct,
  createTestProducts,
  getAuthHeader,
};

// Made with Bob
