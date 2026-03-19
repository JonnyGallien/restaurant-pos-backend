const pool = require('../models/db');

// Add a new menu item
exports.addMenuItem = async (req, res) => {
  const { name, price, station } = req.body;

  try {
    const result = await pool.query(
      'INSERT INTO menu_items (name, price, station) VALUES ($1, $2, $3) RETURNING *',
      [name, price, station]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Error adding menu item:', err);
    res.status(500).json({ error: 'Failed to add menu item' });
  }
};

// Get all menu items
exports.getMenuItems = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM menu_items ORDER BY id ASC');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch menu items' });
  }
};