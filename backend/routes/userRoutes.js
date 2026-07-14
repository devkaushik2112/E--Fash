const express = require('express');
const { getProfile, updateProfile, updatePassword, updateLanguage } = require('../controllers/userController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.put('/password', protect, updatePassword);
router.put('/language', protect, updateLanguage);

module.exports = router;

// Made with Bob
