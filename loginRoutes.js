const express = require('express');
const router = express.Router();
const pool = require('../db');

// POST /login
router.post('/', async (req, res) => {
  const { email, password } = req.body;

  try {
    // 1️⃣ Check if email exists
    const [emailCheck] = await pool.query(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );

    if (emailCheck.length === 0) {
      return res.status(401).json({ error: 'Email not found/Not Registered' });
    }

    const user = emailCheck[0];

    // 2️⃣ Check password
    if (user.password !== password) {
      return res.status(401).json({ error: 'Incorrect password' });
    }

    // 3️⃣ Check status
    if (user.status.toLowerCase() !== 'active') {
      return res.status(403).json({ error: `User is ${user.status}` });
    }

    // ✅ Login successful
    res.json({
      message: 'Login successful',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error('Login error:', err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
