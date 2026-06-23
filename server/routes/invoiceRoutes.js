const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  createInvoice,
  getInvoices,
  getInvoiceStats,
  getInvoiceById,
} = require("../controllers/invoiceController");

router.post("/", protect, createInvoice);
router.get("/", protect, getInvoices);
router.get("/stats", protect, getInvoiceStats);
router.get("/:id", protect, getInvoiceById);

module.exports = router;