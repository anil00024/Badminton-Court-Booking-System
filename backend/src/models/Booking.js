const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    date: { type: String, required: true },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },

    court: { type: mongoose.Schema.Types.ObjectId, ref: "Court", required: true },

    equipment: [
      {
        equipment: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Equipment"
        },
        quantity: { type: Number, default: 1 }
      }
    ],

    coach: { type: mongoose.Schema.Types.ObjectId, ref: "Coach" },

    totalPrice: { type: Number, required: true },
    status: { type: String, enum: ["confirmed", "cancelled"], default: "confirmed" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);
