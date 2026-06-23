const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  generateInvoice,
} = require("../controllers/aiController");

router.post(
  "/generate-invoice",
  protect,
  generateInvoice
);

module.exports = router;