import React from 'react'
import './Home.css'
import Navbar from '../components/Navbar'
import Carousel from '../components/Carousel'
import Categories from '../components/Categories'
import Footer from '../components/Footer'
import Delivery from '../components/Delivery'
import Api from '../components/Api'

export default function Home() {
  return (
    <div>
      <Navbar />
      <Carousel />
      <Categories />
      <Delivery />
      <Api />
      <Footer />
    </div>
  )
}
