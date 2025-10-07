import React, { createContext, useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom';




export const NavbarContext = createContext();
export const NavbarColorContext = createContext();


const NavContext = ({children}) => {
    const [navOpen, setNavOpen] = useState(false)
    const [NavbarColor, setNavbarColor] = useState("white")
    const locate = useLocation().pathname

    useEffect(() => {
      if (locate == "/projects" || locate == '/agency') {
        setNavbarColor('black')
      } else{
        setNavbarColor('white')
      }
      
    }, [locate])
    
  return (
    <NavbarContext.Provider value={{navOpen, setNavOpen}}>
      <NavbarColorContext.Provider value={[NavbarColor, setNavbarColor]}>
    <div>{children}</div>
    </NavbarColorContext.Provider>
    </NavbarContext.Provider>
  )
}

export default NavContext