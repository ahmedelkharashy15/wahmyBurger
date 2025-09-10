import React from 'react'
import './Contact.css'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Locations from '../components/Locations'
import Forms from '../components/Forms'
import Media from '../components/Media'

export default function Contact() {
  return (
    <div className='contact'>
      <Navbar />
      <h2 className='contact-header text-center mb-3'>
        اتصل بنا
      </h2>
      <div className="line mx-auto"></div>
      <Locations />
      <Media />
      <Forms />
      <Footer />
    </div>
  )
}
