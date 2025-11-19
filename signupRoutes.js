// Signup/signupRoutes.js
const express = require("express");
const router = express.Router();
const pool = require("../db");

// POST /signup
router.post("/", async (req, res) => {
  const { name, email, username, password } = req.body;

  try {
    // 1️⃣ Check if email already exists
    const [emailCheck] = await pool.query(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );

    if (emailCheck.length > 0) {
      return res.status(400).json({ error: "Email already registered" });
    }

    // 2️⃣ Check if username already exists
    const [usernameCheck] = await pool.query(
      "SELECT * FROM users WHERE username = ?",
      [username]
    );

    if (usernameCheck.length > 0) {
      return res.status(400).json({ error: "Username already taken" });
    }

    // 3️⃣ Insert new user (default role: Employee, status: active)
    const [result] = await pool.query(
      "INSERT INTO users (name, email, username, password, role, status) VALUES (?, ?, ?, ?, ?, ?)",
      [name, email, username, password, "Employee", "active"]
    );

    res.json({
      message: "Account created successfully",
      user: {
        id: result.insertId,
        name,
        email,
        username,
        role: "Employee",
        status: "active",
      },
    });
  } catch (err) {
    console.error("Signup error:", err.message);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
