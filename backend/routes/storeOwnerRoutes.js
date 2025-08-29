const express = require("express");
const router = express.Router();
const { verifyToken, checkRole } = require("../middleware/authMiddleware");
const { getMyRatings, getMyAverageRating, getAllStoresDetailsByOwnerId } = require('../controllers/storeOwnerController');

router.get("/ratings", verifyToken, checkRole("store_owner"), (req, res) => {
  res.json({ message: "Store owner rating list" });
});

// Store owner-only access
router.use(verifyToken, checkRole('store_owner'));

router.get('/my-ratings', getMyRatings);
router.get('/store', getMyAverageRating)
router.get('/:ownerId', getAllStoresDetailsByOwnerId);


module.exports = router;
