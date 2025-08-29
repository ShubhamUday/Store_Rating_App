const pool = require('../db');

// get all ratings for a specific user
const getUserRatings = async (req, res) => {
    const userId = req.user.userId; // Comes from JWT middleware

    try {
        const result = await pool.query(
            `SELECT store_id, rating 
                FROM ratings 
                WHERE user_id = $1`,
            [userId]
        );

        res.json(result.rows); // returns array [{store_id, rating}, ...]
    } catch (err) {
        console.error("Error fetching user ratings:", err);
        res.status(500).json({ error: "Database error" });
    }
};

{/* Update or Submit Rating  */ }
const updateOrInsertRating = async (req, res) => {
    const storeId = req.params.storeId;
    const userId = req.user.userId;
    const { rating } = req.body;

    // console.log('update insert req storeid,userid,rating', req.params.storeId, req.user.userId, req.body)
    if (rating < 1 || rating > 5) {
        return res.status(400).json({ error: "Rating must be between 1 and 5" });
    }

    try {
        await pool.query(
            `INSERT INTO ratings (user_id, store_id, rating, created_at)
       VALUES ($1, $2, $3, NOW())
       ON CONFLICT (user_id, store_id)
       DO UPDATE SET rating = EXCLUDED.rating, created_at = NOW()`,
            [userId, storeId, rating]
        );

        res.json({ message: "Rating saved successfully" });
    } catch (err) {
        console.error("Error saving rating:", err);
        res.status(500).json({ error: "Database error" });
    }
};

{/* Avegare Rating for all Stores */ }
const getAverageRatings = async (req, res) => {
    // console.log("average rating all stores")
    try {
        const result = await pool.query(
            `SELECT store_id, ROUND(AVG(rating), 2) AS average_rating, 
            COUNT(*) AS total_ratings
            FROM ratings
            GROUP BY store_id`
        );

        res.json(result.rows); // [{store_id: 1, average_rating: 4.5, total_ratings: 10}, ...]
    } catch (err) {
        console.error("Error fetching averages:", err);
        res.status(500).json({ error: "Database error" });
    }
};

{/* Avegare Rating for Single Store */ }
const getAverageRatingByStore = async (req, res) => {
    const { storeId } = req.params;

  try {
    const query = `
      SELECT 
        s.id AS store_id,
        COALESCE(AVG(r.rating), 0)::FLOAT AS average_rating,
        COUNT(r.id)::INT AS total_ratings
      FROM stores s
      LEFT JOIN ratings r ON s.id = r.store_id
      WHERE s.id = $1
      GROUP BY s.id
    `;

    const { rows } = await pool.query(query, [storeId]);

    if (rows.length === 0) {
      return res.status(404).json({ message: "Store not found" });
    }

    res.json(rows[0]); // now numbers, not strings
  } catch (error) {
    console.error("Error fetching average rating:", error);
    res.status(500).json({ message: "Server error" });
  }
};



module.exports = { getUserRatings, updateOrInsertRating, getAverageRatings, getAverageRatingByStore };