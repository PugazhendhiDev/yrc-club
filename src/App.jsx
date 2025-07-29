import React from "react";
import { Route, Routes } from "react-router";
import HomePage from "./pages/home";
import EventsPage from "./pages/events";
import OurTeam from "./pages/ourTeam";
import Navbar from "./components/navbar";
import ScrollToTop from "./components/scrollToTop";

function App() {
  return (
    <>
      <Navbar />
      <ScrollToTop />
      <Routes>
        <Route path="/" index element={<HomePage />} />
        <Route path="/our-team" element={<OurTeam />} />
        <Route path="/events/:year" element={<EventsPage />} />
      </Routes>
    </>
  );
}

export default App;
