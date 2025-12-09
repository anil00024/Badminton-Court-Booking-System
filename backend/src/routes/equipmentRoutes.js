const express = require("express");
const Equipment = require("../models/Equipment");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const equipment = await Equipment.find({ isActive: true });
    res.json(equipment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
