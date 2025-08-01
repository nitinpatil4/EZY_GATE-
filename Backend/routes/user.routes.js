const express = require('express');
const router = express.Router();
const { signup, login, getProfile, updateProfile } = require('../controllers/user.controller');
const { auth, authorize } = require('../middlewares/auth');

// Public routes (no authentication required)
router.post('/signup', signup);
router.post('/login', login);

// Protected routes (authentication required)
router.get('/profile', auth, getProfile);
router.put('/profile', auth, updateProfile);

// Admin only routes
router.get('/admin/users', auth, authorize('admin'), (req, res) => {
  // TODO: Implement get all users for admin
  res.json({ message: 'Admin users route - to be implemented' });
});

module.exports = router; 