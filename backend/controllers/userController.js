const pool = require('../db');
const bcrypt = require("bcryptjs");

{/* List of Stores  GET /stores?search=abc */ }
const listStores = async (req, res) => {
  const { search = '' } = req.query;
  const userId = req.user.userId;

  // console.log("list stores req", req)
  try {
    const result = await pool.query(`
      SELECT 
        s.id AS store_id,
        s.name,
        s.address,
        COALESCE(AVG(r.rating), 0)::numeric(2,1) AS average_rating,
        (
          SELECT rating
          FROM ratings
          WHERE store_id = s.id AND user_id = $2
          LIMIT 1
        ) AS user_rating
      FROM stores s
      LEFT JOIN ratings r ON s.id = r.store_id
      WHERE s.name ILIKE $1 OR s.address ILIKE $1
      GROUP BY s.id
      ORDER BY s.name ASC
    `, [`%${search}%`, userId]);

    res.json(result.rows);
    // console.log("Store list result", result.rows)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stores' });
  }
};

{/* Submit Rating  POST /ratings/:storeId */ }
const submitRating = async (req, res) => {
  console.log("submit rating req ", req)
  const storeId = req.params.storeId;
  const userId = req.user.userId;
  const { rating } = req.body;

  if (rating < 1 || rating > 5) {
    return res.status(400).json({ error: 'Rating must be between 1 and 5' });
  }

  try {
    // Check if rating already exists
    const existing = await pool.query(
      'SELECT * FROM ratings WHERE user_id = $1 AND store_id = $2',
      [userId, storeId]
    );

    if (existing.rows.length > 0) {
      return res.status(409).json({ error: 'You already rated this store. Use update instead.' });
    }

    await pool.query(
      'INSERT INTO ratings (user_id, store_id, rating) VALUES ($1, $2, $3)',
      [userId, storeId, rating]
    );

    res.status(201).json({ message: 'Rating submitted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to submit rating' });
  }
};

{/* Update Rating  PUT /ratings/:storeId */ }
const updateRating = async (req, res) => {
  const storeId = req.params.storeId;
  const userId = req.user.userId;
  const { rating } = req.body;

  if (rating < 1 || rating > 5) {
    return res.status(400).json({ error: 'Rating must be between 1 and 5' });
  }

  try {
    const result = await pool.query(
      'UPDATE ratings SET rating = $1 WHERE user_id = $2 AND store_id = $3',
      [rating, userId, storeId]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'No existing rating found to update' });
    }

    res.json({ message: 'Rating updated successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update rating' });
  }
};

{/** Update Password  PUT /update-password */ }
const updatePassword = async (req, res) => {
  // console.log("update password (userId, req.body)->", req.user.userId, req.body)
  const userId = req.user.userId;
  const { currentPassword, newPassword } = req.body;

  try {
    // Fetch user
    const result = await pool.query("SELECT * FROM users WHERE id = $1", [userId]);
    const user = result.rows[0];

    // console.log("user at updatpss", user)
    if (!user) return res.status(404).json({ error: "User not found" });

    // Check current password
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) return res.status(400).json({ error: "Incorrect current password" });

    // Hash and update new password
    const hashed = await bcrypt.hash(newPassword, 10);
    await pool.query("UPDATE users SET password = $1 WHERE id = $2", [hashed, userId]);

    res.json({ message: "Password updated successfully" });
  } catch (err) {
    res.status(500).json({ error: "Password update failed" });
  }
};

module.exports = {
  listStores,
  submitRating,
  updateRating,
  updatePassword
};
