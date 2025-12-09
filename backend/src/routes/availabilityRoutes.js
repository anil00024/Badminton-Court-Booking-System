const express = require("express");
const Booking = require("../models/Booking");
const Court = require("../models/Court");
const Coach = require("../models/Coach");
const Equipment = require("../models/Equipment");

const router = express.Router();

// Check availability API
router.get("/", async (req, res) => {
  try {
    const { date, startTime, endTime } = req.query;

    if (!date || !startTime || !endTime) {
      return res.status(400).json({ error: "Missing date or time range" });
    }

    // Find all bookings that overlap with requested time
    const overlappingBookings = await Booking.find({
      date,
      $or: [
        { startTime: { $lt: endTime }, endTime: { $gt: startTime } }
      ]
    });

    // Courts not booked
    const bookedCourts = overlappingBookings.map(b => b.court.toString());
    const freeCourts = await Court.find({ _id: { $nin: bookedCourts }, isActive: true });

    // Coaches not booked
    const bookedCoaches = overlappingBookings
      .filter(b => b.coach)
      .map(b => b.coach.toString());

    const freeCoaches = await Coach.find({ _id: { $nin: bookedCoaches }, isActive: true });

    res.json({
      courts: freeCourts,
      coaches: freeCoaches,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
