const express = require("express");
const Booking = require("../models/Booking");
const Court = require("../models/Court");
const Coach = require("../models/Coach");
const Equipment = require("../models/Equipment");

const router = express.Router();

// Pricing conditions
const isPeakHour = (hour) => hour >= 18 && hour < 21; // 5 PM - 9 PM
const isWeekend = (date) => {
  const day = new Date(date).getDay();
  return day === 0 || day === 6; // Sunday or Saturday
};

// 📌 Create a Booking (POST /api/bookings)
router.post("/", async (req, res) => {
  try {
    const { date, startTime, endTime, courtId, coachId, equipment } = req.body;

    if (!date || !startTime || !endTime || !courtId) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // Check for double booking
    const overlappingBooking = await Booking.findOne({
      date,
      court: courtId,
      $or: [
        { startTime: { $lt: endTime }, endTime: { $gt: startTime } }
      ]
    });

    if (overlappingBooking) {
      return res.status(400).json({
        error: "Court already booked for this slot",
      });
    }

    const court = await Court.findById(courtId);
    if (!court) return res.status(400).json({ error: "Court not found" });

    let totalPrice = court.baseRatePerHour;
    const startHour = parseInt(startTime.split(":")[0]);

    // Dynamic Pricing Calculations
    if (isPeakHour(startHour)) {
      totalPrice += court.baseRatePerHour * 0.20; // +20% peak charge
    }

    if (isWeekend(date)) {
      totalPrice += court.baseRatePerHour * 0.25; // +25% weekend charge
    }

    if (court.type === "indoor") {
      totalPrice += court.baseRatePerHour * 0.15; // +15% indoor charge
    }

    // Coach Fee
    let coach = null;
    if (coachId) {
      coach = await Coach.findById(coachId);
      if (coach) totalPrice += coach.hourlyRate;
    }

    // Equipment Fees
    let equipmentData = [];
    if (equipment && equipment.length > 0) {
      for (const item of equipment) {
        const eq = await Equipment.findById(item.id);
        if (eq) {
          equipmentData.push({
            equipment: eq._id,
            quantity: item.quantity,
          });
          totalPrice += eq.baseRatePerHour * item.quantity;
        }
      }
    }

    const newBooking = new Booking({
      date,
      startTime,
      endTime,
      court: court._id,
      coach: coach ? coach._id : null,
      equipment: equipmentData,
      totalPrice,
    });

    await newBooking.save();

    return res.json({
      message: "Booking Confirmed Successfully!",
      booking: newBooking,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// 📌 Get All Bookings (GET /api/bookings)
router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("court")
      .populate("coach")
      .populate("equipment.equipment")
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch bookings" });
  }
});

module.exports = router;
