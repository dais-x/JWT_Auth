const jwt = require('jsonwebtoken');

function authMiddleware(req, res, next) {
    // Get token from the Authorization header
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Format is "Bearer TOKEN"

    if (!token) {
        // If no token is provided, return 401 Unauthorized
        return res.status(401).json({ message: 'Access denied. No token provided.' });
    }

    try {
        // Verify the token using the secret key
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // Attach the decoded user payload to the request object
        req.user = decoded;
        
        // Proceed to the next middleware or route handler
        next();
    } catch (error) {
        // If token is invalid (e.g., expired, wrong signature), return 403 Forbidden
        res.status(403).json({ message: 'Invalid token.' });
    }
}

module.exports = authMiddleware;