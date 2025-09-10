import React from 'react'
import './Menu.css'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Offers from '../components/Offers'
import Burger from '../components/Burger'
import Cheese from '../components/Cheese'
import Chicken from '../components/Chicken'
import Snacks from '../components/Snacks'
import Mega from '../components/Mega'

export default function Menu() {
  return (
    <div>
      <Navbar />
      <div className="container main-menu">
        <h2 className='menu-header text-center mb-3'>
          قائمة الطعام
        </h2>
        <div className="line mx-auto"></div>
        <Offers />
        <Burger />
        <Cheese />
        <Chicken />
        <Snacks />
        <Mega />
      </div>
      <Footer />
    </div>
  )
}
