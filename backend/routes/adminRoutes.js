const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/auth');
const adminController = require('../controllers/adminController');

// All routes require authentication and admin role
router.use(protect);
router.use(admin);

// Dashboard route
router.get('/dashboard', adminController.getDashboard);

// Product management routes
router.post('/products', adminController.createProduct);
router.put('/products/:id', adminController.updateProduct);
router.delete('/products/:id', adminController.deleteProduct);
router.patch('/products/:id/stock', adminController.updateStock);
router.patch('/products/:id/featured', adminController.toggleFeatured);
router.patch('/products/:id/trending', adminController.toggleTrending);
router.patch('/products/:id/status', adminController.toggleStatus);

module.exports = router;

// Made with Bob
