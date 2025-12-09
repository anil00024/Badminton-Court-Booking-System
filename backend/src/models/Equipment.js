const mongoose = require("mongoose");

const equipmentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  quantityTotal: { type: Number, required: true },
  baseRatePerHour: { type: Number, required: true },
  isActive: { type: Boolean, default: true }
});

module.exports = mongoose.model("Equipment", equipmentSchema);
