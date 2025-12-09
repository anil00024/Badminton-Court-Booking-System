import React, { useState } from "react";
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const AvailabilityPage = ({ data, bookingDetails }) => {
  const navigate = useNavigate();
  const [selectedCourt, setSelectedCourt] = useState(null);
  const [selectedCoach, setSelectedCoach] = useState(null);

  if (!data || !bookingDetails) return <h2>No availability data found</h2>;

  const handleConfirm = () => {
    if (!selectedCourt || !selectedCoach) {
      alert("Please select a court and a coach");
      return;
    }

    const court = data.courts.find((c) => c._id === selectedCourt);
    const coach = data.coaches.find((c) => c._id === selectedCoach);

    navigate("/confirm", {
      state: {
        bookingDetails,
        selectedCourt,
        selectedCoach,
        court,
        coach,
      },
    });
  };

  return (
    <Container style={{ marginTop: 40 }}>
      <Typography variant="h5" color="primary" gutterBottom>
        Select Court & Coach
      </Typography>

      <Typography variant="body1" gutterBottom>
        📅 {bookingDetails.date} | 🕒 {bookingDetails.startTime} -{" "}
        {bookingDetails.endTime}
      </Typography>

      {/* Courts */}
      <Typography variant="h6" style={{ marginTop: 25 }}>
        Available Courts
      </Typography>

      <Grid container spacing={2}>
        {data.courts.map((court) => (
          <Grid item xs={12} sm={6} md={4} key={court._id}>
            <Card
              style={{
                border:
                  selectedCourt === court._id
                    ? "3px solid #1976d2"
                    : "1px solid #ccc",
              }}
            >
              <CardContent>
                <Typography variant="h6">{court.name}</Typography>
                <Typography>Type: {court.type}</Typography>
                <Typography>Rate: ₹{court.baseRatePerHour}/hr</Typography>
                <Button
                  fullWidth
                  variant="contained"
                  style={{ marginTop: 10 }}
                  onClick={() => setSelectedCourt(court._id)}
                >
                  Select Court
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Coaches */}
      <Typography variant="h6" style={{ marginTop: 30 }}>
        Available Coaches
      </Typography>

      <Grid container spacing={2}>
        {data.coaches.map((coach) => (
          <Grid item xs={12} sm={6} md={4} key={coach._id}>
            <Card
              style={{
                border:
                  selectedCoach === coach._id
                    ? "3px solid #9c27b0"
                    : "1px solid #ccc",
              }}
            >
              <CardContent>
                <Typography variant="h6">{coach.name}</Typography>
                <Typography>Rate: ₹{coach.hourlyRate}/hr</Typography>
                <Button
                  fullWidth
                  variant="outlined"
                  style={{ marginTop: 10 }}
                  onClick={() => setSelectedCoach(coach._id)}
                >
                  Select Coach
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Button
        variant="contained"
        color="success"
        fullWidth
        style={{ marginTop: 30 }}
        onClick={handleConfirm}
      >
        Confirm Booking
      </Button>

      <Button
        variant="text"
        color="secondary"
        fullWidth
        style={{ marginTop: 10 }}
        onClick={() => navigate("/")}
      >
        ⬅ Back
      </Button>
    </Container>
  );
};

export default AvailabilityPage;
