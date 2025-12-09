require("dotenv").config();
const mongoose = require("mongoose");
const Court = require("../models/Court");
const Equipment = require("../models/Equipment");
const Coach = require("../models/Coach");
const PricingRule = require("../models/PricingRule");

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB for Seeding");

    // Clear old data
    await Court.deleteMany();
    await Equipment.deleteMany();
    await Coach.deleteMany();
    await PricingRule.deleteMany();

    // Courts
    await Court.insertMany([
      { name: "Court 1", type: "indoor", baseRatePerHour: 300 },
      { name: "Court 2", type: "indoor", baseRatePerHour: 320 },
      { name: "Court 3", type: "outdoor", baseRatePerHour: 200 },
      { name: "Court 4", type: "outdoor", baseRatePerHour: 220 },
    ]);

    // Equipment
    await Equipment.insertMany([
      { name: "Racket", quantityTotal: 10, baseRatePerHour: 50 },
      { name: "Shoes", quantityTotal: 8, baseRatePerHour: 40 },
    ]);

    // Coaches
    await Coach.insertMany([
      { name: "Coach A", hourlyRate: 250 },
      { name: "Coach B", hourlyRate: 300 },
      { name: "Coach C", hourlyRate: 220 },
    ]);

    // Pricing Rules
    await PricingRule.insertMany([
      {
        name: "Peak Hours",
        type: "PEAK",
        percentage: 20,
        config: { startHour: 18, endHour: 21 }, // 6PM - 9PM
      },
      {
        name: "Weekend",
        type: "WEEKEND",
        percentage: 25,
      },
      {
        name: "Indoor Premium",
        type: "INDOOR",
        percentage: 15,
      },
    ]);

    console.log("🎯 Seeding Completed Successfully!");
    process.exit(0);

  } catch (error) {
    console.error("❌ Seeding Error:", error);
    process.exit(1);
  }
};

seedData();
