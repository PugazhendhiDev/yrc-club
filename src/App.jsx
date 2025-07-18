import React from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import ScrollToTop from "./utils/scrollToTop";
import HomePage from "./pages/home";
import EventsPage from "./pages/events";
import OurTeam from "./pages/ourTeam";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/our-team" element={<OurTeam />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
