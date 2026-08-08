const express = require("express");
const router = express.Router();

const {
  addCategory,
  getCategories,
} = require("../controllers/categoryController");

const { protect, admin } = require("../middleware/authMiddleware");

router.post("/", protect, admin, addCategory);
router.get("/", getCategories);

module.exports = router;