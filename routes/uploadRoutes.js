
const express = require("express");
const router = express.Router();

const upload = require("../middleware/uploadMiddleware");
const { verifyToken, adminOnly } = require("../middleware/authMiddleware");
const { uploadImage } = require("../controllers/uploadController");

router.post(
  "/",
  verifyToken,
  adminOnly,
  upload.single("image"),
  uploadImage
);

module.exports = router;
