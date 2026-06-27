require('dotenv').config();
const dns = require('dns');
// Force Google DNS at Node.js level to bypass ISP/router SRV record blocking
dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const cookieParser = require('cookie-parser');

// ─── Passport config (must come after dotenv) ─────────────────────────────────
require('./src/config/passport');
const passport = require('passport');

// ─── Routes ───────────────────────────────────────────────────────────────────
const authRoutes = require('./src/routes/auth');

const app = express();
const PORT = process.env.PORT || 5000;

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(
  cors({
    origin: [
      process.env.CLIENT_URL || 'http://localhost:5173',
      'http://localhost:5173',
      'http://localhost:5174',
    ],
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(passport.initialize());

// ─── Health check ─────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) =>
  res.json({ status: 'ok', time: new Date().toISOString() })
);

// ─── Auth routes ──────────────────────────────────────────────────────────────
app.use('/api/auth', authRoutes);

// ─── 404 handler ─────────────────────────────────────────────────────────────
app.use((req, res) =>
  res.status(404).json({ success: false, message: 'Route not found.' })
);

// ─── Global error handler ─────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res
    .status(500)
    .json({ success: false, message: 'Internal server error.' });
});

// ─── Connect to MongoDB then start server ─────────────────────────────────────
mongoose
  .connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 10000,
    family: 4, // Force IPv4 — fixes SRV DNS issues on Windows
  })
  .then(() => {
    console.log('✅  MongoDB Atlas connected:', process.env.MONGODB_URI.split('@')[1]);
    app.listen(PORT, () => {
      console.log(`🚀  Dishoom backend running on http://localhost:${PORT}`);
      console.log(`🔑  Google OAuth: http://localhost:${PORT}/api/auth/google`);
    });
  })
  .catch((err) => {
    console.error('❌  MongoDB connection failed:', err.message);
    process.exit(1);
  });
