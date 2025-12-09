const mongoose = require("mongoose");

const pricingRuleSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, required: true }, // e.g. PEAK_HOUR, WEEKEND, INDOOR
  percentage: { type: Number, default: 0 },
  flatAmount: { type: Number, default: 0 },
  config: { type: Object, default: {} },
  isActive: { type: Boolean, default: true }
});

module.exports = mongoose.model("PricingRule", pricingRuleSchema);
