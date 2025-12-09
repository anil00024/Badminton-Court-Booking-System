require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/database");

const app = express();

app.use(cors());
app.use(express.json());

// Register Routes
app.use("/api/courts", require("./routes/courtRoutes"));
app.use("/api/equipment", require("./routes/equipmentRoutes"));
app.use("/api/coaches", require("./routes/coachRoutes"));
app.use("/api/availability", require("./routes/availabilityRoutes"));
app.use("/api/bookings", require("./routes/bookingRoutes"));

// Default Route
app.get("/", (req, res) => {
  res.send("Badminton Court Booking API is running");
});

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
});
