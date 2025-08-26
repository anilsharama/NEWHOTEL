import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./pages/header";
import Room from "./pages/rooms";
import Home from "./pages/Home";
import Services from "./pages/services";
import Contact from "./pages/Contact";
import Footer from "./pages/Footer";
import Register from "./pages/register";
import UserPage from './pages/profile';
import Pool from "./pages/pool";
import About from "./pages/about";
import Food from "./pages/Food";
import Spa from "./pages/Spa";
import FoodPag from "./pages/dishs";
import Spa2 from "./pages/spa2";
import Footerdish from "./pages/Footerdish";
import SpaFooter from "./pages/Spafooter";
import Booking from "./pages/Booking";
function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        {/* ✅ Home Page shows multiple sections */}
        <Route path="/" element={
          <>
            <Home />
            <Services />
            <Room />
            <Pool />
            <Food />
            <Spa />
            <About />
            <Contact />
            <Footer />
          </>
        } />

        {/* ✅ Other routes */}
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/room" element={<Room />} />
        <Route path="/pool" element={<Pool />} />
        <Route path="/login" element={<Register />} />
        <Route path="/profile" element={<UserPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/food" element={<Food />} />
        <Route path="/spa" element={<Spa />} />
         <Route path="/Booking" element={<Booking />} />
      
        <Route path="/Spa2" element={
          <>
      
          <Spa2 />
          <SpaFooter/>
      
      </>
      } />

        <Route
          path="/Dishs" element={
            <>
              <FoodPag />
              <Footerdish />
            </>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
