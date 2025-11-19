const express = require('express');
const router = express.Router();
const pool = require('../db');

// ✅ GET all inventory items
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM inventory');
    res.json(rows);
  } catch (err) {
    console.error('Error fetching inventory:', err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

// ✅ ADD new inventory item
router.post('/', async (req, res) => {
  const { product, itemNo, category, quantity, price, status } = req.body;
  try {
    const [result] = await pool.query(
      'INSERT INTO inventory (product, itemNo, category, quantity, price, status) VALUES (?, ?, ?, ?, ?, ?)',
      [product, itemNo, category, quantity, price, status]
    );
    res.json({ id: result.insertId, message: 'Item added successfully' });
  } catch (err) {
    console.error('Error adding item:', err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

// ✅ UPDATE inventory item
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { product, itemNo, category, quantity, price, status } = req.body;
  try {
    await pool.query(
      'UPDATE inventory SET product=?, itemNo=?, category=?, quantity=?, price=?, status=? WHERE id=?',
      [product, itemNo, category, quantity, price, status, id]
    );
    res.json({ message: 'Item updated successfully' });
  } catch (err) {
    console.error('Error updating item:', err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

// ✅ DELETE inventory item
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM inventory WHERE id=?', [id]);
    res.json({ message: 'Item deleted successfully' });
  } catch (err) {
    console.error('Error deleting item:', err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
