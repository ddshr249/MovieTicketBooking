const express = require("express");
const router = express.Router();

const {
  bookTicket,
  cancelBooking,
} = require("../controllers/bookingController");

router.post("/", bookTicket);
router.put("/:id/cancel", cancelBooking);

module.exports = router;