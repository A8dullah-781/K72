import React from 'react'
import ReactDom, { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import { StrictMode } from 'react'
import Stairs from './Components/Common/Stairs.jsx'
import NavbarContext from './Context/NavContext.jsx'

createRoot(document.getElementById('root')).render(

  <StrictMode>
    <BrowserRouter>
    <Stairs>
      <NavbarContext>
        <App />
      </NavbarContext>
    </Stairs>
    </BrowserRouter>
  </StrictMode>,
)
