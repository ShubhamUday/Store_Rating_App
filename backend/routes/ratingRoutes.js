const express = require("express");
const router = express.Router();
const { verifyToken, checkRole } = require("../middleware/authMiddleware");
const { getUserRatings, updateOrInsertRating, getAverageRatings, getAverageRatingByStore } = require("../controllers/ratingController");


// GET All Ratings by UserID
router.get("/user/me", verifyToken, getUserRatings);

// GET All Ratings by StoreID

// GET Average Rating by StoreID

// Update or Submit Ratings by UserID, StoreID
router.post("/:storeId", verifyToken, updateOrInsertRating);

// Average ratings for all stores
router.get("/average", getAverageRatings);

// Average ratings for single Store
router.get("/average/:storeId", getAverageRatingByStore);

module.exports = router;
