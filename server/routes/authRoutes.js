const express = require('express');
const router = express.Router();
const {
  registerUser,
  loginUser,
  googleLogin,
  forgotPassword,
  resetPassword,
  getUserProfile,
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

/**
 * Authentication Routes
 * Base path: /api/auth
 */

// POST /api/auth/register - Register a new user
router.post('/register', registerUser);

// POST /api/auth/login - User login
router.post('/login', loginUser);

// POST /api/auth/google - Google OAuth Authentication
router.post('/google', googleLogin);

// POST /api/auth/forgot-password - Generate password reset token and send email
router.post('/forgot-password', forgotPassword);

// PUT /api/auth/reset-password/:token - Reset user password using token
router.put('/reset-password/:token', resetPassword);

// GET /api/auth/me - Get current user profile (protected)
router.get('/me', protect, getUserProfile);

module.exports = router;
