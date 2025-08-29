const express = require("express");
const router = express.Router();
const { verifyToken, checkRole } = require("../middleware/authMiddleware");
const {
  listStores,
  submitRating,
  updateRating,
  updatePassword,
} = require("../controllers/userController");


// All routes require user auth
router.post("/rate-store", verifyToken, checkRole("user"));
router.get("/stores", verifyToken, listStores);
router.post("/ratings/:storeId", submitRating);
router.put("/ratings/:storeId", updateRating);

router.put("/update-password", verifyToken, updatePassword);

module.exports = router;
