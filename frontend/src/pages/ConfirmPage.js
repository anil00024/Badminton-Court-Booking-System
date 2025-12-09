import React from "react";
import {
  Container,
  Typography,
  Button,
  Card,
  CardContent,
  Stack,
} from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../services/api";

const ConfirmPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) return <h2>No booking data found</h2>;

  const { bookingDetails, selectedCourt, selectedCoach, court, coach } = state;

  const confirmBooking = async () => {
    try {
      const res = await API.post("/bookings", {
        date: bookingDetails.date,
        startTime: bookingDetails.startTime,
        endTime: bookingDetails.endTime,
        courtId: selectedCourt,
        coachId: selectedCoach,
      });

      navigate("/success", {
        state: {
          booking: res.data.booking,
          bookingDetails,
          court,
          coach,
        },
      });
    } catch (error) {
      console.error(error);
      alert("Booking failed");
    }
  };

  return (
    <Container style={{ marginTop: 40 }}>
      <Typography variant="h5" color="primary" gutterBottom>
        Confirm Your Booking
      </Typography>

      <Card>
        <CardContent>
          <Stack spacing={1}>
            <Typography>
              📅 Date: <strong>{bookingDetails.date}</strong>
            </Typography>
            <Typography>
              🕒 Time:{" "}
              <strong>
                {bookingDetails.startTime} - {bookingDetails.endTime}
              </strong>
            </Typography>
            <Typography>
              🏸 Court: <strong>{court?.name}</strong> ({court?.type})
            </Typography>
            <Typography>
              👨‍🏫 Coach: <strong>{coach?.name}</strong>
            </Typography>
          </Stack>
        </CardContent>
      </Card>

      <Button
        fullWidth
        color="success"
        variant="contained"
        style={{ marginTop: 30 }}
        onClick={confirmBooking}
      >
        CONFIRM NOW
      </Button>

      <Button
        fullWidth
        color="error"
        variant="outlined"
        style={{ marginTop: 10 }}
        onClick={() => navigate(-1)}
      >
        CANCEL
      </Button>
    </Container>
  );
};

export default ConfirmPage;
