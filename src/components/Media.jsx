import React from 'react'
import './Media.css'

export default function Media() {
  return (
    <div className="my-5 container">
      <h5>
          تابعونا على وسائل التواصل
      </h5>
      <div className="line"></div>
      <div className="media">
        <div class="row row-cols-1 row-cols-md-5 mx-auto mt-4 gx-5">
            <div class="col text-center">
              <a class="text-decoration-none text-dark d-inline-block">
                <p><i class="fab fa-facebook"></i></p>
                <p>فيسبوك</p>
              </a>
            </div>
            <div class="col text-center">
              <a class="text-decoration-none text-dark d-inline-block">
                <p><i class="fab fa-instagram"></i></p>
                <p>انستجرام</p>
              </a>
            </div>
            <div class="col text-center">
              <a class="text-decoration-none text-dark d-inline-block">
                <p><i class="fab fa-twitter"></i></p>
                <p>تويتر</p>
              </a>
            </div>
            <div class="col text-center">
              <a class="text-decoration-none text-dark d-inline-block">
                <p><i class="fab fa-tiktok"></i></p>
                <p>تيكتوك</p>
              </a>
            </div>
            <div class="col text-center">
              <a class="text-decoration-none text-dark d-inline-block">
                <p><i class="fab fa-youtube"></i></p>
                <p>يوتيوب</p>
              </a>
            </div>
        </div>
      </div>
    </div>
  )
}
