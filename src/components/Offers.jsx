import React from 'react'
import data from '../menu'

export default function Offers() {
  
    const truncateText = (text, length) => {
        return text.length > length ? text.substring(0, length) + '...' : text;
    }
    
    return (
    <div className='offers my-3'>
        <h5>
            العروض
        </h5>
        <div className="line"></div>
        <div className="mt-4 row">
            {data.map((item)=>{
            if(item.type === "عروض"){
                return(
                    <div className="col-8 col-sm-6 col-md-4 col-lg-2 mb-3 mb-md-0 mx-auto mx-sm-0">
                        <div class="card">
                            <img src={item.img} class="card-img-top" height={150} />
                            <div class="card-body">
                                <h5 class="card-title">{item.name}</h5>
                                <p class="card-text"><small className="text-muted">{truncateText(item.info,60)}</small></p>
                                <div className='d-flex align-items-center justify-content-between'>
                                    <span>{item.price} EGP</span>
                                    <a href="#" class="btn btn-primary">اطلب</a>
                                </div>
                            </div>
                        </div>
                    </div>
                )
            }
            })}
        </div>
    </div>
  )
}
