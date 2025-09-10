import React from 'react'
import './Categories.css'
import cat1 from '../assets/cat1.png'
import cat2 from '../assets/cat2.png'
import cat3 from '../assets/cat3.png'
import cat4 from '../assets/cat4.png'
import cat5 from '../assets/cat5.png'
import cat6 from '../assets/cat6.png'
import { NavLink } from 'react-router-dom'

export default function Categories() {
  return (
    <div className='container cats my-5 '>
      <h5>استكشاف القائمة</h5>
      <div className="line"></div>
      <div class="row row-cols-1 row-cols-sm-2 row-cols-lg-3 text-center container mx-auto my-4">
        <div class="col">
          <div class="card card1 shadow p-3 mb-5 bg-body rounded">
            <div class="card-body">
              <img src={cat1} alt="" />
              <h5 class="card-title my-3">العروض</h5>
              <NavLink className="card-link" to='/menu'>
                شوف باقي المنيو &nbsp;<i class="fas fa-caret-left"></i>
              </NavLink>
            </div>
          </div>
        </div>
        <div class="col">
          <div class="card card2 shadow p-3 mb-5 bg-body rounded mt-4 mt-sm-0">
            <div class="card-body">
              <img src={cat2} alt="" />
              <h5 class="card-title my-3">برجر سادة</h5>
              <NavLink className="card-link" to='/menu'>
                شوف باقي المنيو &nbsp;<i class="fas fa-caret-left"></i>
              </NavLink>
            </div>
          </div>
        </div>
        <div class="col">
          <div class="card card3 shadow p-3 mb-5 bg-body rounded mt-4 mt-lg-0">
            <div class="card-body">
              <img src={cat3} alt="" />
              <h5 class="card-title my-3">برجر حشو جبن</h5>
              <NavLink className="card-link" to='/menu'>
                شوف باقي المنيو &nbsp;<i class="fas fa-caret-left"></i>
              </NavLink>
            </div>
          </div>
        </div>
        <div class="col">
          <div class="card card4 shadow p-3 mb-5 bg-body rounded mt-4 mt-lg-0">
            <div class="card-body">
              <img src={cat4} alt="" />
              <h5 class="card-title my-3">ساندوتشات الدجاج</h5>
              <NavLink className="card-link" to='/menu'>
                شوف باقي المنيو &nbsp;<i class="fas fa-caret-left"></i>
              </NavLink>
            </div>
          </div>
        </div>
        <div class="col">
          <div class="card card4 shadow p-3 mb-5 bg-body rounded mt-4 mt-lg-0">
            <div class="card-body">
              <img src={cat5} alt="" />
              <h5 class="card-title my-3">وجبات خفيفة</h5>
              <NavLink className="card-link" to='/menu'>
                شوف باقي المنيو &nbsp;<i class="fas fa-caret-left"></i>
              </NavLink>
            </div>
          </div>
        </div>
        <div class="col">
          <div class="card card4 shadow p-3 mb-5 bg-body rounded mt-4 mt-lg-0">
            <div class="card-body">
              <img src={cat6} alt="" />
              <h5 class="card-title my-3">ميجا أنجوس بوكس</h5>
              <NavLink className="card-link" to='/menu'>
                شوف باقي المنيو &nbsp;<i class="fas fa-caret-left"></i>
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
