const express = require("express");
const Court = require("../models/Court");

const router = express.Router();

// Get all courts
router.get("/", async (req, res) => {
  try {
    const courts = await Court.find({ isActive: true });
    res.json(courts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
