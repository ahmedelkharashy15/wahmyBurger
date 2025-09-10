import React from 'react'
import './About.css'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import aboutImg from '../assets/aboutPage.jpg'

export default function About() {
  return (
    <div className='about text-center'>
      <Navbar />
      <h2 className='about-header mb-3'>
        من نحن
      </h2>
      <div className="line mx-auto"></div>
      <img src={aboutImg} className='mt-5 about-img' />
      <p className='container my-5 fs-4 p-2'>
        وهمي برجر ملوك البرجر المشوي بساندوتشات عملاقه غرقانة جبنه و بطاطس بطعم خيالي و من عالم تاني · أكبر قطعه فرايد تشيكن في الوطن العربي

        برجر وهمي هو مطعم في مصر يقدم أكلات من اجود انواع البرجر وبيوصل إلى المهندسين - نادي الزمالك, محطة الرمل و العصافرة.

        يعتبر مطعم وهمي من البراندات المصرية الاكثر مبيعا ويقدم افضل العروض على ساندويتشات البرجر .
      </p>
      <Footer />
    </div>
  )
}
