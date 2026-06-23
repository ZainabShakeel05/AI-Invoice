const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const {
  createClient,
  getClients,
} = require("../controllers/clientController");

router.post("/", protect, createClient);
router.get("/", protect, getClients);

module.exports = router;