import React from 'react'
import './Navbar.css'
import { NavLink, useLocation } from 'react-router-dom'
import logo from '../assets/brandLogo.png'
import wahmyBrand from '../assets/wahmyBrand.png'
import { useState } from 'react'

export default function Navbar() {
  
  const location = useLocation()
  const isHomePage = location.pathname === '/'
  const navbarStyle = {
    backgroundColor : isHomePage? '' : 'rgba(255, 0, 0, 0.797)'
  }
  
  const [color , setColor] = useState(false)
  const changeColor =() => {
    if(window.scrollY >= 56){
      setColor(true)
    }else{
      setColor(false)
    }
  }

  window.addEventListener("scroll" , changeColor)
  
  return (
    <nav className={color? "navbar navbar-expand-lg navbar-dark fixed-top nav-scroll" : "navbar navbar-expand-lg navbar-dark fixed-top"} style={navbarStyle}>
        <div class="container">
            <NavLink className="navbar-brand" to='/'>
                <img src={logo} width={50} />
                <img src={wahmyBrand} width={90} />
            </NavLink>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
              <i class="fas fa-bars text-white"></i>
            </button>
            <div class="collapse navbar-collapse" id="navbarSupportedContent">
            <ul class="navbar-nav me-auto mb-2 mb-lg-0 text-center">
                <li class="nav-item">
                <NavLink className="nav-link mx-3" aria-current="page" to='/'>الرئيسية</NavLink>
                </li>
                <li class="nav-item mx-3">
                <NavLink className="nav-link" aria-current="page" to='/menu'>قائمة الطعام</NavLink>
                </li>
                <li class="nav-item mx-3">
                <NavLink className="nav-link" aria-current="page" to='/contact'>اتصل بنا</NavLink>
                </li>
                <li class="nav-item mx-3">
                <NavLink className="nav-link" aria-current="page" to='/about'>من نحن</NavLink>
                </li>
            </ul>
            </div>
        </div>
    </nav>
  )
}
