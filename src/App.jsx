

import React, { useState, useEffect } from 'react';
import './App.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
// React Router
import { HashRouter, Routes, Route } from "react-router-dom";

// Components

import Signin from './components/Signin';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import Machine from './components/Machine';
import Service from './components/Service';
import Profile from './components/Profile';
import Metal from './components/Metal';




function App() {
  const [count, setCount] = useState(0);

  // Initialize AOS animations
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  return (
    <HashRouter>
           <div style={{ backgroundColor: 'white',fontFamily:'sans-serif'}}>

      <Routes>

        <Route path="/Signin" element={<Signin/>} />
               <Route path="/" element={<Home/>} />
        <Route path="/About" element={<About/>} />
        <Route path="/Contact" element={<Contact/>} />
        <Route path="/Metal" element={<Metal/>} />
        <Route path="/Service" element={<Service/>} />
        <Route path="/Profile" element={<Profile/>} />
        <Route path="/Machine" element={<Machine/>} />

      </Routes>
      </div>
    </HashRouter>
  );
}

export default App;
