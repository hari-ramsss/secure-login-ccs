const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
    loginUser,
    verifyOtp,
    getUserProfile,
    signupUser
} = require('../controllers/Authcontroller');
const { protect } = require('../middleware/authMiddleware');

// @route   POST /api/signup
// @desc    Register a new user
// @access  Public
router.post(
    '/signup',
    [
        body('fullName', 'Full name is required').not().isEmpty(),
        body('username', 'Username is required').not().isEmpty(),
        body('mobile', 'Mobile number is required').not().isEmpty(),
        body('password', 'Password is required').isLength({ min: 6 }),
        body('confirmPassword', 'Confirm password is required').not().isEmpty(),
    ],
    signupUser
);

// @route   POST /api/login
// @desc    Authenticate user & get token
// @access  Public
router.post(
    '/login',
    [
        body('username', 'Username is required').not().isEmpty(),
        body('password', 'Password is required').exists(),
    ],
    loginUser
);

// @route   POST /api/verify-otp
// @desc    Verify OTP
// @access  Public
router.post(
    '/verify-otp',
    [
        body('username', 'Username is required').not().isEmpty(),
        body('otp', 'OTP is required').not().isEmpty(),
    ],
    verifyOtp
);

// @route   GET /api/profile
// @desc    Get user profile
// @access  Private
router.get('/profile', protect, getUserProfile);

module.exports = router;