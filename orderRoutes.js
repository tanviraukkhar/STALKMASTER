const express = require('express');
const router = express.Router();
const pool = require('../db');

// ----------------------------------------------
// 🚀 GET all orders
// ----------------------------------------------
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM orders ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    console.error('Error fetching orders:', err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

// ----------------------------------------------
// 🚀 CREATE new order (quantity auto-decreased by trigger)
// ----------------------------------------------
router.post('/', async (req, res) => {
  const { inventory_id, product, itemNo, category, incoming, order_date, quantity, price, paid, action } = req.body;

  try {
    const [result] = await pool.query(
      `INSERT INTO orders 
      (inventory_id, product, itemNo, category, incoming, order_date, quantity, price, paid, action)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [inventory_id, product, itemNo, category, incoming, order_date, quantity, price, paid, action]
    );

    res.json({
      id: result.insertId,
      message: 'Order created & inventory updated successfully'
    });

  } catch (err) {
    console.error('Error creating order:', err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

// ----------------------------------------------
// 🚀 DELETE order (does NOT restore quantity)
// ----------------------------------------------
router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM orders WHERE id = ?', [req.params.id]);
    res.json({ message: 'Order deleted successfully' });
  } catch (err) {
    console.error('Error deleting order:', err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
