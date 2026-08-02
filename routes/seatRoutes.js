const express = require("express");
const router = express.Router();

const {
  getSeats,
  lockSeats,
} = require("../controllers/seatController");

// Lock Seats
router.post("/lock", lockSeats);

// Get Available Seats
router.get("/:showId", getSeats);

module.exports = router;