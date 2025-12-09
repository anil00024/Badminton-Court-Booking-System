import React from "react";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Divider,
  Stack,
} from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";

const SuccessPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) return <h2>No booking to display</h2>;

  const { booking, bookingDetails, court, coach } = state;

  return (
    <Container style={{ marginTop: 50 }}>
      <Typography
        variant="h4"
        align="center"
        gutterBottom
        style={{ color: "green" }}
      >
        ✅ Booking Successful!
      </Typography>

      <Card style={{ maxWidth: 600, margin: "20px auto" }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Booking Summary
          </Typography>
          <Divider style={{ marginBottom: 15 }} />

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
            <Typography>
              💰 Total Price:{" "}
              <strong>
                ₹
                {booking?.totalPrice?.toFixed
                  ? booking.totalPrice.toFixed(2)
                  : booking.totalPrice}
              </strong>
            </Typography>
            <Typography>
              🆔 Booking ID: <strong>{booking?._id}</strong>
            </Typography>
          </Stack>
        </CardContent>
      </Card>

      <Button
        variant="contained"
        fullWidth
        onClick={() => navigate("/")}
        style={{ maxWidth: 400, margin: "0 auto", display: "block" }}
      >
        Go to Home
      </Button>
    </Container>
  );
};

export default SuccessPage;
