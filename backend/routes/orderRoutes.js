const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/auth');
const orderController = require('../controllers/orderController');

// User routes (require authentication)
router.post('/', protect, orderController.createOrder);
router.get('/', protect, orderController.getUserOrders);
router.get('/:id', protect, orderController.getOrderById);

// Admin routes
router.put('/:id', protect, admin, orderController.updateOrderStatus);

module.exports = router;

// Made with Bob
