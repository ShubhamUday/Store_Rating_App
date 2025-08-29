const express = require("express");
const router = express.Router();
const { verifyToken, checkRole } = require("../middleware/authMiddleware");
const { getDashboardStats, createUser, getUsers, getStores, createStore, } = require("../controllers/adminController");


router.get("/dashboard", verifyToken, checkRole("admin"), getDashboardStats);
router.post("/add-user", createUser);
router.get("/users", getUsers);
router.get("/stores", getStores);
router.post("/add-store", createStore);

module.exports = router;
