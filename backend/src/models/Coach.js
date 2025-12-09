const mongoose = require("mongoose");

const coachSchema = new mongoose.Schema({
  name: { type: String, required: true },
  hourlyRate: { type: Number, required: true },
  isActive: { type: Boolean, default: true }
});

module.exports = mongoose.model("Coach", coachSchema);
