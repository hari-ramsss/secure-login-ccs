const User = require('../models/user');
const generateOTP = require('../utils/otpGenerator');
const sendSMS = require('../utils/smsService');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');

// @desc    Register a new user
// @route   POST /api/signup
// @access  Public
const signupUser = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { fullName, username, mobile, password, confirmPassword } = req.body;

  try {
    // Check if passwords match
    if (password !== confirmPassword) {
      return res.status(400).json({ message: 'Passwords do not match' });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Create new user
    const user = new User({
      fullName,
      username,
      mobile,
      password
    });

    await user.save();

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        _id: user._id,
        fullName: user.fullName,
        username: user.username,
        mobile: user.mobile,
        createdAt: user.createdAt
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Authenticate user & get token
// @route   POST /api/login
// @access  Public
const loginUser = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { username, password } = req.body;

  try {
    // Check if user exists
    const user = await User.findOne({ username });

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check if password matches
    const isMatch = await user.matchPassword(password);

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Generate OTP
    const otp = generateOTP();

    // Set OTP expiration (5 minutes)
    const otpExpires = new Date(Date.now() + 5 * 60 * 1000);

    // Save OTP and expiration to user
    user.otp = otp;
    user.otpExpires = otpExpires;
    await user.save();

    // Send OTP via SMS using Fast2SMS
    const message = `${otp} is your OTP for secure login. Valid for 5 minutes.`;
    const smsResult = await sendSMS(user.mobile, message);

    // Log detailed SMS result
    console.log(`SMS Delivery Status for ${user.username} (${user.mobile}):`, smsResult);

    if (!smsResult.success) {
      console.error('Failed to send OTP via SMS:', smsResult.error);
      // We'll still proceed with the login even if SMS fails, but log the error
    }

    res.json({
      message: 'OTP sent to your mobile number',
      username: user.username,
      otp: process.env.NODE_ENV === 'development' ? otp : undefined, // Only include OTP in development
      otpExpires: otpExpires.toISOString(), // Send expiration time as ISO string
      smsStatus: smsResult.success ? 'sent' : 'failed',
      smsDetails: process.env.NODE_ENV === 'development' ? 'SMS simulation in development' : smsResult
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Verify OTP and generate token
// @route   POST /api/verify-otp
// @access  Public
const verifyOtp = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { username, otp } = req.body;

  try {
    // Check if user exists
    const user = await User.findOne({ username });

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check if OTP matches and hasn't expired
    if (user.otp !== otp) {
      return res.status(401).json({ message: 'Invalid OTP' });
    }

    if (user.otpExpires < Date.now()) {
      return res.status(401).json({ message: 'OTP has expired' });
    }

    // Create token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: '30d',
    });

    // Clear OTP fields
    user.otp = undefined;
    user.otpExpires = undefined;
    await user.save();

    // Create user object without password for response
    const userResponse = {
      _id: user._id,
      id: user._id,
      fullName: user.fullName,
      username: user.username,
      mobile: user.mobile,
      createdAt: user.createdAt,
      token: token
    };

    res.json(userResponse);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get user profile
// @route   GET /api/profile
// @access  Private
const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    // Create user object without password
    const userResponse = {
      _id: user._id,
      id: user._id,
      fullName: user.fullName,
      username: user.username,
      mobile: user.mobile,
      createdAt: user.createdAt
    };
    res.json(userResponse);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  signupUser,
  loginUser,
  verifyOtp,
  getUserProfile,
};