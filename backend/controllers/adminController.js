const pool = require("../db");
const bcrypt = require("bcryptjs");

// GET /admin/dashboard
const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await pool.query("SELECT COUNT(*) FROM users");
    const totalStores = await pool.query("SELECT COUNT(*) FROM stores");
    const totalRatings = await pool.query("SELECT COUNT(*) FROM ratings");

    res.json({
      total_users: parseInt(totalUsers.rows[0].count),
      total_stores: parseInt(totalStores.rows[0].count),
      total_ratings: parseInt(totalRatings.rows[0].count),
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to load dashboard data" });
  }
};

// POST /admin/add-user
const createUser = async (req, res) => {
  const { name, email, password, address, role } = req.body;

  if (!["admin", "user", "store_owner"].includes(role)) {
    return res.status(400).json({ error: "Invalid role" });
  }

  if (!password || password.length < 8) {
    return res.status(400).json({ error: "Password too short" });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await pool.query(
      "INSERT INTO users (name, email, password, address, role) VALUES ($1, $2, $3, $4, $5) RETURNING id, name, email, role",
      [name, email, hashedPassword, address, role]
    );
    res.status(201).json({ message: "User created", user: result.rows[0] });
  } catch (error) {
    if (error.code === "23505") {
      res.status(409).json({ error: "Email already exists" });
    } else {
      res.status(500).json({ error: "Failed to create user" });
    }
  }
};

// GET /admin/users?search=keyword&role=store_owner
const getUsers = async (req, res) => {
  const { search = "", role } = req.query;
  let query = "SELECT id, name, email, address, role FROM users WHERE 1=1";
  const values = [];

  if (search) {
    query += " AND (name ILIKE $1 OR email ILIKE $1 OR address ILIKE $1)";
    values.push(`%${search}%`);
  }

  if (role) {
    query += values.length ? " AND role = $2" : " AND role = $1";
    values.push(role);
  }

  try {
    const result = await pool.query(query, values);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
};

// GET /admin/stores?search=some
const getStores = async (req, res) => {
  const { search = "" } = req.query;

  try {
    const result = await pool.query(
      `
      SELECT 
        s.id, s.name, s.email, s.address,
        u.name AS owner_name,
        COALESCE(AVG(r.rating), 0)::numeric(2,1) AS average_rating
      FROM stores s
      LEFT JOIN users u ON s.owner_id = u.id
      LEFT JOIN ratings r ON s.id = r.store_id
      WHERE s.name ILIKE $1 OR s.address ILIKE $1
      GROUP BY s.id, u.name
      ORDER BY s.name
    `,
      [`%${search}%`]
    );

    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch stores" });
  }
};

const createStore = async (req, res) => {
  const { name, email, address, owner_id } = req.body;
  // console.log("creat store req.body", req.body)

  if (!name || !email || !address || !owner_id) {
    return res.status(400).json({ error: "Missing fields" });
  }

  try {
    const result = await pool.query(
      "INSERT INTO stores (name, email, address, owner_id) VALUES ($1, $2, $3, $4) RETURNING *",
      [name, email, address, owner_id]
    );
    res.status(201).json({ message: "Store created", store: result.rows[0] });
    // console.log('create store admincntr',result.row[0])
  } catch (err) {
    res.status(500).json({ error: "Failed to create store" });
  }
};

module.exports = {
  getDashboardStats,
  createUser,
  getUsers,
  getStores,
  createStore,
};
