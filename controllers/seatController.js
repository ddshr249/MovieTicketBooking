const Seat = require("../models/Seat");
const { redisClient } = require("../config/redis");

// Get Available Seats
exports.getSeats = async (req, res) => {
  try {
    const seats = await Seat.find({ show: req.params.showId });
    res.json(seats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Lock Seats
exports.lockSeats = async (req, res) => {
  try {
    const { showId, seatIds } = req.body;

    for (const seatId of seatIds) {
      const key = `lock:${showId}:${seatId}`;

      const exists = await redisClient.get(key);

      if (exists) {
        return res.status(400).json({
          message: `Seat ${seatId} is already locked`,
        });
      }

      await redisClient.setEx(key, 300, "LOCKED");
    }

    res.status(200).json({
      message: "Seats Locked Successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};