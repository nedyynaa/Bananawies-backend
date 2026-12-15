
const express = require("express");
const router = express.Router();

const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

const {
  verifyToken,
  adminOnly,
} = require("../middleware/authMiddleware");

// READ - Bisa diakses semua pengunjung
router.get("/", getProducts);
router.get("/:id", getProductById);

// CREATE, UPDATE, DELETE - Admin only
router.post("/", verifyToken, adminOnly, createProduct);
router.put("/:id", verifyToken, adminOnly, updateProduct);
router.delete("/:id", verifyToken, adminOnly, deleteProduct);

module.exports = router;
