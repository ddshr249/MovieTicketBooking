const Booking = require("../models/Booking");
const { redisClient } = require("../config/redis");

exports.bookTicket = async (req, res) => {
  try {
    const { user, show, seats, totalAmount } = req.body;

    for (const seat of seats) {
      const key = `lock:${show}:${seat}`;
      const locked = await redisClient.get(key);

      if (!locked) {
        return res.status(400).json({
          message: `Seat ${seat} is not locked`,
        });
      }
    }

    const booking = await Booking.create({
      user,
      show,
      seats,
      totalAmount,
    });

    for (const seat of seats) {
      await redisClient.del(`lock:${show}:${seat}`);
    }

    res.status(201).json({
      message: "Ticket Booked Successfully",
      booking,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

exports.cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status: "CANCELLED" },
      { new: true }
    );

    res.json({
      message: "Booking Cancelled Successfully",
      booking,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};