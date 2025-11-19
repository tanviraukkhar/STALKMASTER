const express = require('express');
const router = express.Router();
const pool = require('../db');

// ✅ Get all users
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT id, name, email, username, role, status FROM users'
    );
    res.json(rows);
  } catch (err) {
    console.error('Error fetching users:', err);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// ✅ Get user by ID
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await pool.query(
      'SELECT id, name, email, username, role, password, status FROM users WHERE id = ?',
      [id]
    );
    if (rows.length > 0) {
      res.json(rows[0]);
    } else {
      res.status(404).json({ error: 'User not found' });
    }
  } catch (err) {
    console.error('Error fetching user:', err);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

// ✅ Add new user (Register)
router.post('/', async (req, res) => {
  const { name, email, username, password, role, status } = req.body;
  try {
    const [result] = await pool.query(
      'INSERT INTO users (name, email, username, password, role, status) VALUES (?, ?, ?, ?, ?, ?)',
      [name, email, username, password, role, status]
    );
    res.json({ message: 'User registered successfully', id: result.insertId });
  } catch (err) {
    console.error('Error adding user:', err);
    res.status(500).json({ error: 'Failed to add user' });
  }
});

// ✅ Update user
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { name, email, username, password, role, status } = req.body;

  try {
    // Only update role and status (or any fields provided)
    const fields = [];
    const values = [];

    if (name !== undefined) { fields.push('name=?'); values.push(name); }
    if (email !== undefined) { fields.push('email=?'); values.push(email); }
    if (username !== undefined) { fields.push('username=?'); values.push(username); }
    if (password !== undefined) { fields.push('password=?'); values.push(password); }
    if (role !== undefined) { fields.push('role=?'); values.push(role); }
    if (status !== undefined) { fields.push('status=?'); values.push(status); }

    values.push(id);

    const sql = `UPDATE users SET ${fields.join(', ')} WHERE id=?`;
    await pool.query(sql, values);

    res.json({ message: 'User updated successfully' });
  } catch (err) {
    console.error('Error updating user:', err);
    res.status(500).json({ error: 'Failed to update user' });
  }
});


// ✅ Delete user
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM users WHERE id=?', [id]);
    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    console.error('Error deleting user:', err);
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

module.exports = router;
