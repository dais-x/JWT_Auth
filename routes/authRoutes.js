const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const router = express.Router();

// In-memory "database" for demonstration purposes
const users = [];

// ## Register a new user
// POST /api/auth/register
router.post('/register', async (req, res) => {
    try {
        const { username, password } = req.body;
        
        if (!username || !password) {
            return res.status(400).json({ message: 'Username and password are required.' });
        }

        // Check if user already exists
        const userExists = users.find(user => user.username === username);
        if (userExists) {
            return res.status(409).json({ message: 'Username already taken.' });
        }

        // Hash the password before storing it
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = { id: users.length + 1, username, password: hashedPassword };
        users.push(newUser);

        console.log('Users:', users); // For debugging
        res.status(201).json({ message: 'User registered successfully!' });

    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});


// ## Login a user
// POST /api/auth/login
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        
        // Find the user by username
        const user = users.find(user => user.username === username);
        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }

        // Compare the provided password with the stored hashed password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }

        // If credentials are correct, create a JWT
        const payload = {
            userId: user.id,
            username: user.username
        };

        const token = jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: '1h' } // Token expires in 1 hour
        );
        
        res.json({ message: 'Login successful!', token });

    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});


module.exports = router;