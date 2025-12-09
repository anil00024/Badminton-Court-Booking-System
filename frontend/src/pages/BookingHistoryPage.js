import React, { useEffect, useState } from "react";
import { Container, Typography, Card, CardContent } from "@mui/material";
import API from "../services/api";

const BookingHistoryPage = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    API.get("/bookings")
      .then(res => setBookings(res.data))
      .catch(console.error);
  }, []);

  return (
    <Container style={{ marginTop: 40 }}>
      <Typography variant="h5" color="primary" gutterBottom>
        Booking History
      </Typography>

      {bookings.map(b => (
        <Card key={b._id} style={{ marginTop: 15 }}>
          <CardContent>
            <Typography>
              📅 {b.date} | 🕒 {b.startTime} - {b.endTime}
            </Typography>
            <Typography>
              Court: {b.court?.name} | Coach: {b.coach?.name}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Container>
  );
};

export default BookingHistoryPage;
