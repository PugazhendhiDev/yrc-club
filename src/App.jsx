import React from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import HomePage from "./pages/home";
import EventsPage from "./pages/events";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/events" element={<EventsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
