import React, { useState } from "react";
import { Container, TextField, Button, Typography, Box } from "@mui/material";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

const HomePage = ({ onAvailability }) => {
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  const navigate = useNavigate();

  const checkAvailability = async () => {
    if (!date || !startTime || !endTime) {
      alert("Please fill all fields");
      return;
    }

    try {
      const response = await API.get("/availability", {
        params: { date, startTime, endTime }
      });

      onAvailability(response.data, { date, startTime, endTime });
      navigate("/availability");
    } catch (error) {
      console.error(error);
      alert("Failed to fetch availability");
    }
  };

  return (
    <Container maxWidth="sm" style={{ marginTop: 50 }}>
      <Typography variant="h4" align="center" color="primary" gutterBottom>
        Court Booking System
      </Typography>

      <Box display="flex" flexDirection="column" gap="20px">
        <TextField type="date" label="Select Date"
          InputLabelProps={{ shrink: true }}
          value={date} onChange={(e) => setDate(e.target.value)} />

        <TextField type="time" label="Start Time"
          InputLabelProps={{ shrink: true }}
          value={startTime} onChange={(e) => setStartTime(e.target.value)} />

        <TextField type="time" label="End Time"
          InputLabelProps={{ shrink: true }}
          value={endTime} onChange={(e) => setEndTime(e.target.value)} />

        <Button variant="contained" onClick={checkAvailability}>
          Check Availability
        </Button>
      </Box>
    </Container>
  );
};

export default HomePage;
