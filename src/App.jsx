import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Features from './components/Features';
import Membership from "./components/Membership";
import About from './components/About';
import Classes from './components/Classes';
import FullSchedule from "./components/FullSchedule";
import Trainers from './components/Trainers ';
import TestimonialsSlider from './components/TestimonialsSlider.jsx';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';
import JoinPage from './components/JoinPage';

const App = () => {
  const [activeSection, setActiveSection] = useState("home");

   const dataToShow = {
    plan: "Premium Membership",
    price: "$49.99/month",
    features: ["Unlimited Classes", "Personal Trainer", "Nutrition Plan"]
  };

  return (
    <Router>
      <div className='min-h-screen flex flex-col bg-gray-50'>
        
        <Navbar activeSection={activeSection}/>

        <main>

          <Routes>

            {/* Home Page */}
            <Route 
              path="/" 
              element={
                <>
                  <Hero/>
                  <Features/>
                  <About/>
                  <Classes/>
                  <Trainers/>
                  <TestimonialsSlider/>
                  <ContactUs/>
                  <Footer/>
                </>
              } 
            />

            {/* Membership Page */}
            <Route path="/membership" element={<Membership />} />

            {/* Schedule Page */}
            <Route path="/schedule" element={<FullSchedule />} />
              
             <Route path="/join" element={<JoinPage data={dataToShow} />} />
          </Routes>

        </main>

      </div>
    </Router>
  )
}

export default App

