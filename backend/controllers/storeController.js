const pool = require('../db');

// GET All Stores
const getAllStores = async (req, res) => {
    // console.log("get allstores")
  try {
    const result = await pool.query(
      `SELECT id, name, email, address, owner_id, created_at 
       FROM stores
       ORDER BY id ASC`
    );

    res.json(result.rows); // returns array of stores
  } catch (err) {
    console.error("Error fetching stores:", err);
    res.status(500).json({ error: "Database error" });
  }
};


// GET Stores by Owner


module.exports = { getAllStores };