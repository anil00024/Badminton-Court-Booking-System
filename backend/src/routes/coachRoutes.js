const express = require("express");
const Coach = require("../models/Coach");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const coaches = await Coach.find({ isActive: true });
    res.json(coaches);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
