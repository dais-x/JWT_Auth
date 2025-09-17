// Load environment variables from .env file
require('dotenv').config();

const express = require('express');
const authRoutes = require('./routes/authRoutes');
const protectedRoutes = require('./routes/protectedRoutes');
const authMiddleware = require('./authMiddleware');

const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// Public routes for authentication
app.use('/api/auth', authRoutes);

// Protected routes that require a valid JWT
app.use('/api', authMiddleware, protectedRoutes);

// Simple welcome route
app.get('/', (req, res) => {
    res.send('Welcome to the JWT Auth API! 👋');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});