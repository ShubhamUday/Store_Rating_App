const pool = require('../db');

// GET /store/my-ratings
const getMyRatings = async (req, res) => {
  const ownerId = req.user.userId;

  try {
    // Get store ID owned by the logged-in owner
    const storeResult = await pool.query(
      'SELECT id FROM stores WHERE owner_id = $1',
      [ownerId]
    );

    if (storeResult.rows.length === 0) {
      return res.status(404).json({ error: 'No store found for this owner' });
    }

    const storeId = storeResult.rows[0].id;

    // Get user ratings for the store
    const ratingsResult = await pool.query(
      `SELECT u.name, u.email, r.rating, r.created_at
       FROM ratings r
       JOIN users u ON r.user_id = u.id
       WHERE r.store_id = $1
       ORDER BY r.created_at DESC`,
      [storeId]
    );

    res.json({
      store_id: storeId,
      total_ratings: ratingsResult.rowCount,
      ratings: ratingsResult.rows
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve ratings' });
  }
};

// GET /store/average-rating
const getMyAverageRating = async (req, res) => {
  const ownerId = req.user.userId;

  try {
    const result = await pool.query(`
      SELECT 
        s.id AS store_id,
        s.name AS store_name,
        COALESCE(ROUND(AVG(r.rating), 2), 0) AS average_rating,
        COUNT(r.id) AS total_ratings
      FROM stores s
      LEFT JOIN ratings r ON s.id = r.store_id
      WHERE s.owner_id = $1
      GROUP BY s.id
    `, [ownerId]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'No store found for this owner' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve average rating' });
  }
};

// GET All Stores details by OwnerID
const getAllStoresDetailsByOwnerId = async (req, res) => {

  const { ownerId } = req.params;

  try {
    const query = `
      SELECT 
        s.id AS store_id,
        s.name AS store_name,
        s.email AS store_email,
        s.address AS store_address,
        s.created_at AS store_created_at,
        u.id AS owner_id,
        u.name AS owner_name,
        u.email AS owner_email,
        u.address AS owner_address,
        u.role AS owner_role,
        u.created_at AS owner_created_at
      FROM stores s
      JOIN users u ON s.owner_id = u.id
      WHERE s.owner_id = $1
      ORDER BY s.created_at DESC
    `;

    const { rows } = await pool.query(query, [ownerId]);

    if (rows.length === 0) {
      return res.status(404).json({ message: "No stores found for this owner" });
    }

    res.json({
      owner: {
        id: rows[0].owner_id,
        name: rows[0].owner_name,
        email: rows[0].owner_email,
        address: rows[0].owner_address,
        role: rows[0].owner_role,
        created_at: rows[0].owner_created_at,
      },
      stores: rows.map((r) => ({
        id: r.store_id,
        name: r.store_name,
        email: r.store_email,
        address: r.store_address,
        created_at: r.store_created_at,
      })),
    });
  } catch (error) {
    console.error("Error fetching stores:", error);
    res.status(500).json({ message: "Server error" });
  }
}

module.exports = {
  getMyRatings,
  getMyAverageRating,
  getAllStoresDetailsByOwnerId,
};
