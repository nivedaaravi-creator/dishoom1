const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const passport = require('passport');
const crypto = require('crypto');
const User = require('../models/User');
const Otp = require('../models/Otp');
const { protect } = require('../middleware/auth');
const { sendOtpEmail } = require('../services/email');

// ─── Helper: sign JWT ─────────────────────────────────────────────────────────
const signToken = (userId) =>
  jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

// ─── Helper: strong password validation ──────────────────────────────────────
const validatePassword = (password) => {
  const errors = [];
  if (password.length < 8)          errors.push('at least 8 characters');
  if (!/[A-Z]/.test(password))      errors.push('one uppercase letter (A-Z)');
  if (!/[a-z]/.test(password))      errors.push('one lowercase letter (a-z)');
  if (!/[0-9]/.test(password))      errors.push('one number (0-9)');
  if (!/[^A-Za-z0-9]/.test(password)) errors.push('one special character (!@#$%^&*)');
  return errors;
};

// ─── POST /api/auth/send-otp ──────────────────────────────────────────────────
router.post('/send-otp', async (req, res) => {
  try {
    const { email, name } = req.body;
    if (!email) return res.status(400).json({ success: false, message: 'Email is required.' });

    // Check if email already registered
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(409).json({ success: false, message: 'An account with this email already exists.' });
    }

    // Invalidate any previous unused OTPs for this email
    await Otp.deleteMany({ email: email.toLowerCase() });

    // Generate 6-digit OTP
    const otp = String(Math.floor(100000 + crypto.randomInt(900000)));

    // Save OTP to DB
    await Otp.create({
      email: email.toLowerCase(),
      otp,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000),
    });

    // Send email
    await sendOtpEmail(email, otp, name || 'Guest');

    return res.json({ success: true, message: `OTP sent to ${email}. Valid for 10 minutes.` });
  } catch (err) {
    console.error('Send OTP error:', err);
    return res.status(500).json({ success: false, message: 'Failed to send OTP. Please try again.' });
  }
});

// ─── POST /api/auth/verify-otp ────────────────────────────────────────────────
router.post('/verify-otp', async (req, res) => {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) return res.status(400).json({ success: false, message: 'Email and OTP are required.' });

    const record = await Otp.findOne({ email: email.toLowerCase(), used: false });

    if (!record) return res.status(400).json({ success: false, message: 'OTP not found or already used. Please request a new OTP.' });

    // Check expiry
    if (record.expiresAt < new Date()) {
      await Otp.deleteOne({ _id: record._id });
      return res.status(400).json({ success: false, message: 'OTP has expired. Please request a new one.' });
    }

    // Limit attempts
    if (record.attempts >= 5) {
      await Otp.deleteOne({ _id: record._id });
      return res.status(429).json({ success: false, message: 'Too many wrong attempts. Please request a new OTP.' });
    }

    // Verify OTP
    if (record.otp !== String(otp).trim()) {
      record.attempts += 1;
      await record.save();
      const remaining = 5 - record.attempts;
      return res.status(400).json({ success: false, message: `Incorrect OTP. ${remaining} attempt(s) remaining.` });
    }

    // Mark as used
    record.used = true;
    await record.save();

    return res.json({ success: true, message: 'Email verified successfully!' });
  } catch (err) {
    console.error('Verify OTP error:', err);
    return res.status(500).json({ success: false, message: 'Verification failed. Please try again.' });
  }
});

// ─── POST /api/auth/signup ────────────────────────────────────────────────────
router.post('/signup', async (req, res) => {
  try {
    const { name, email, password, confirmPassword, phone, address } = req.body;

    // Validation
    if (!name || !email || !password || !confirmPassword) {
      return res
        .status(400)
        .json({ success: false, message: 'All fields are required.' });
    }

    if (password !== confirmPassword) {
      return res
        .status(400)
        .json({ success: false, message: 'Passwords do not match.' });
    }

    // Strong password check
    const pwErrors = validatePassword(password);
    if (pwErrors.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Password must contain: ${pwErrors.join(', ')}.`,
      });
    }

    // Check duplicate email
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email already exists.',
      });
    }

    // Create user (password will be hashed by pre-save hook)
    const user = await User.create({
      name,
      email,
      password,
      phone: phone || '',
      address: address || '',
      provider: 'local',
    });

    const token = signToken(user._id);

    return res.status(201).json({
      success: true,
      message: 'Account created successfully!',
      token,
      user: user.toJSON(),
    });
  } catch (err) {
    console.error('Signup error:', err);
    return res
      .status(500)
      .json({ success: false, message: 'Server error. Please try again.' });
  }
});

// ─── POST /api/auth/login ─────────────────────────────────────────────────────
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: 'Email and password are required.' });
    }

    // Find user and include password field (it's excluded by default via toJSON)
    const user = await User.findOne({ email: email.toLowerCase() }).select(
      '+password'
    );

    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: 'Invalid email or password.' });
    }

    // Google-only accounts have no password
    if (user.provider === 'google' && !user.password) {
      return res.status(401).json({
        success: false,
        message:
          'This account uses Google Sign-In. Please continue with Google.',
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ success: false, message: 'Invalid email or password.' });
    }

    const token = signToken(user._id);

    return res.json({
      success: true,
      message: 'Login successful!',
      token,
      user: user.toJSON(),
    });
  } catch (err) {
    console.error('Login error:', err);
    return res
      .status(500)
      .json({ success: false, message: 'Server error. Please try again.' });
  }
});

// ─── GET /api/auth/google ─────────────────────────────────────────────────────
router.get(
  '/google',
  passport.authenticate('google', { scope: ['profile', 'email'] })
);

// ─── GET /api/auth/google/callback ───────────────────────────────────────────
router.get(
  '/google/callback',
  passport.authenticate('google', {
    session: false,
    failureRedirect: `${process.env.CLIENT_URL}?auth_error=google_failed`,
  }),
  (req, res) => {
    // Issue JWT and redirect to frontend with token in query param
    const token = signToken(req.user._id);
    res.redirect(`${process.env.CLIENT_URL}?token=${token}`);
  }
);

// ─── GET /api/auth/me ─────────────────────────────────────────────────────────
router.get('/me', protect, (req, res) => {
  return res.json({
    success: true,
    user: req.user.toJSON(),
  });
});

// ─── POST /api/auth/logout ────────────────────────────────────────────────────
// JWT is stateless; logout is handled client-side by removing the token.
// This endpoint exists for completeness / future blacklist support.
router.post('/logout', protect, (req, res) => {
  return res.json({ success: true, message: 'Logged out successfully.' });
});

module.exports = router;
