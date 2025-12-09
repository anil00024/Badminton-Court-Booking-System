const mongoose = require("mongoose");

const courtSchema = new mongoose.Schema({
  name: { type: String, required: true }, 
  type: { type: String, enum: ["indoor", "outdoor"], required: true },
  baseRatePerHour: { type: Number, required: true },
  isActive: { type: Boolean, default: true }
});

module.exports = mongoose.model("Court", courtSchema);
