import React, { useRef } from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Home from './Pages/Home.jsx'
import Agence from './Pages/Agence.jsx'
import Projects from './Pages/Projects.jsx'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import Navbar from './Components/Navigation/Navbar.jsx'
import FullScreenNav from './Components/Navigation/FullScreenNav.jsx'
import Contact from './Pages/Contact.jsx'

import LocomotiveScroll from 'locomotive-scroll';



const App = () => {

  
const locomotiveScroll = new LocomotiveScroll();
  
  return (
    <div>
      <Navbar/>
      <FullScreenNav/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/agency" element={<Agence />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  )
}

export default App