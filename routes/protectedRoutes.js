const express = require('express');
const router = express.Router();

// ## Get user profile data
// GET /api/profile
// This route is protected by the authMiddleware in server.js
router.get('/profile', (req, res) => {
    // The user information is available from the request object (added by middleware)
    res.json({ 
        message: `Welcome, ${req.user.username}! This is protected data.`,
        user: req.user 
    });
});

module.exports = router;