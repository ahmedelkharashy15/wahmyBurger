import React from 'react'
import './Forms.css'

export default function Forms() {
  return (
    <div className="my-5 container">
      <h5>
        تواصلوا معانا للاقتراحات  
      </h5>
      <div className="line"></div>
      <div className="forms mt-4">
        <form className='w-50 mx-auto'>
          <div className="d-flex flex-column flex-sm-row justify-content-between gap-4">
            <div className='col-12 col-sm-6'>
              <div class="mb-3">
                <label for="exampleInputEmail1" class="form-label">البريد الالكتروني</label>
                <input type="email" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"/>
              </div>
              <div class="mb-3">
                <label for="exampleInputName1" class="form-label">الاسم</label>
                <input type="text" class="form-control" id="exampleInputName1"/>
              </div>
              <div class="mb-3">
                <label for="exampleInputNumber1" class="form-label">رقم الهاتف</label>
                <input type="number" class="form-control" id="exampleInputNumber1"/>
              </div>
            </div>

            <div class="col-12 col-sm-6 d-flex flex-column mb-3">
              <label for="exampleFormControlTextarea1" class="form-label">رسالتك</label>
              <textarea class="form-control" id="exampleFormControlTextarea1"></textarea>
            </div>
          </div>
          <button type="submit" class="btn btn-primary">إرسال</button>
        </form>
      </div>
    </div>
  )
}
