import React from "react";
import { Route, Routes } from "react-router";
import ScrollToTop from "./utils/scrollToTop";
import HomePage from "./pages/home";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import About from "./pages/about";
import Events from "./pages/events";
import OurTeam from "./pages/ourTeam";
import DonorForm from "./pages/donorForm";
import Page404 from "./pages/page404";

function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" index element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/our-team" element={<OurTeam />} />
        <Route path="/events" element={<Events />} />
        <Route path="/donor-registration" element={<DonorForm />} />
        <Route path="*" element={<Page404 />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
