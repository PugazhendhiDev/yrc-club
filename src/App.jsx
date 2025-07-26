import React, { useState, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router";
import { HashLoader } from "react-spinners";
import HomePage from "./pages/home";
import EventsPage from "./pages/events";
import OurTeam from "./pages/ourTeam";

function App() {
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    setLoading(true);
    const timeout = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timeout);
  }, [location.pathname]);

  if (loading) {
    return (
      <div className="loader-wrapper">
        <div className="loader-container">
          <HashLoader color="#fecaca" />
        </div>
      </div>
    );
  }
  return (
    <Routes>
      <Route path="/" index element={<HomePage />} />
      <Route path="/our-team" element={<OurTeam />} />
      <Route path="/events" element={<EventsPage />} />
    </Routes>
  );
}

export default App;
