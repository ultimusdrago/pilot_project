const express = require('express');
const router = express.Router();
const apiRoutes = require('./api.routes');
const userRoutes = require('./user.routes');

// Register all routes
router.use('/', apiRoutes);        // Base API routes
router.use('/users', userRoutes);  // User related routes

// You can add more route registrations here as your app grows
// Example: router.use('/auth', authRoutes);

module.exports = router;