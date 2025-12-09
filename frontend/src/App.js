import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AvailabilityPage from "./pages/AvailabilityPage";
import ConfirmPage from "./pages/ConfirmPage";
import SuccessPage from "./pages/SuccessPage";

function App() {
  const [availabilityData, setAvailabilityData] = useState(null);
  const [bookingDetails, setBookingDetails] = useState(null);

  return (
    <BrowserRouter>
      <Routes>
        {/* Home */}
        <Route
          path="/"
          element={
            <HomePage
              onAvailability={(data, details) => {
                setAvailabilityData(data);
                setBookingDetails(details);
              }}
            />
          }
        />

        {/* Availability */}
        <Route
          path="/availability"
          element={
            <AvailabilityPage
              data={availabilityData}
              bookingDetails={bookingDetails}
            />
          }
        />

        {/* Confirm */}
        <Route path="/confirm" element={<ConfirmPage />} />

        {/* Success */}
        <Route path="/success" element={<SuccessPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
