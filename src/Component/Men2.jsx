import React, { useState } from 'react'
import img1 from "/images/img 1.webp"
import img2 from "/images/men/img1.jpg"
import img3 from "/images/men/img2.jpg"
import img4 from "/images/men/img3.jpg"
import img5 from "/images/men/img4.jpg"
import img6 from "/images/men/img5.jpg"
import img7 from "/images/men/img6.jpg"
import img8 from "/images/men/img7.jpg"
import img9 from "/images/men/img8.jpg"
import img10 from "/images/men/img9.jpg"
import img11 from "/images/men/img10.jpg"
import img12 from "/images/men/img11.jpg"
import Pages from './Pages'





function Men2() {
  return (
    <div>
      <div className="container">
        <center><h1>MEN 2</h1></center>
        <div className="row">
          <div className="col-lg-3">
            <div class="menu-card" >
              <a href="/detail">
              <img src={img1} alt="..." id='1' />
              </a>
              <h3>Men's Taja Commissioner</h3>
              <h5 >Rs.1999</h5>
              <p className='text-decoration-line-through'>5999</p>
              <a  class="order-btn" >Order Now</a>
            </div>
          </div>

          <div className="col-lg-3">
            <div class="menu-card" >
              <img src={img2} alt="..." id='2' />
              <h3>Russ Men's Sneakers</h3>
              <h5>Rs.1999</h5>
              <p className='text-decoration-line-through'>5999</p>
              <a href="contact.html" class="order-btn">Order Now</a>
            </div>
          </div>

          <div className="col-lg-3">
            <div class="menu-card" >
              <img src={img3} alt="..." id='3'/>
              <h3>Russ Men's Sneakers</h3>
              <h5>Rs.1999</h5>
              <p className='text-decoration-line-through'>5999</p>
              <a href="contact.html" class="order-btn">Order Now</a>
            </div>
          </div>

          <div className="col-lg-3">
            <div class="menu-card" >
              <img src={img4} alt="..." id='4' />
              <h3>Boots Shoes Maca</h3>
              <h5>Rs.1999</h5>
              <p className='text-decoration-line-through'>5999</p>
              <a href="contact.html" class="order-btn">Order Now</a>
            </div>
          </div>

          <div className="col-lg-3">
            <div class="menu-card" >
              <img src={img5} alt="..." id='5' />
              <h3>Men's Woodland Sneakers</h3>
              <p>Rs.1999</p>
              <a href="contact.html" class="order-btn">Order Now</a>
            </div>
          </div>

          <div className="col-lg-3">
            <div class="menu-card" >
              <img src={img6} alt="..." id='6'/>
              <h3>Men's Leather Moccasin</h3>
              <h5>Rs.1999</h5>
              <p className='text-decoration-line-through'>5999</p>
              <a href="contact.html" class="order-btn">Order Now</a>
            </div>
          </div>

          <div className="col-lg-3">
            <div class="menu-card" >
              <img src={img7} alt="..." id='7' />
              <h3>Men's Boots Shoes</h3>
              <h5>Rs.1999</h5>
              <p className='text-decoration-line-through'>5999</p>
              <a href="contact.html" class="order-btn">Order Now</a>
            </div>
          </div>

          <div className="col-lg-3">
            <div class="menu-card" >
              <img src={img8} alt="..." id='8' />
              <h3>Boots Sport Shoes</h3>
              <h5>Rs.1999</h5>
              <p className='text-decoration-line-through'>5999</p>
              <a href="contact.html" class="order-btn">Order Now</a>
            </div>
          </div>

          <div className="col-lg-3">
            <div class="menu-card" >
              <img src={img9} alt="..." id='9'/>
              <h3>Sport Shoes Maca</h3>
              <h5>Rs.1999</h5>
              <p className='text-decoration-line-through'>5999</p>
              <a href="contact.html" class="order-btn">Order Now</a>
            </div>
          </div>

          <div className="col-lg-3">
            <div class="menu-card" >
              <img src={img10} alt="" id='10' />
              <h3>Men's Casual Shoes Maca</h3>
              <h5>Rs.1999</h5>
              <p className='text-decoration-line-through'>5999</p>
              <a href="contact.html" class="order-btn">Order Now</a>
            </div>
          </div>

          <div className="col-lg-3">
            <div class="menu-card" >
              <img src={img11} alt="..." id='11' />
              <h3>Men's Casual Shoes</h3>
              <h5>Rs.1999</h5>
              <p className='text-decoration-line-through'>5999</p>
              <a href="contact.html" class="order-btn">Order Now</a>
            </div>
          </div>

          <div className="col-lg-3">
            <div class="menu-card" >
              <img src={img12} alt="..." id='12' />
              <h3>Men's Stylish Shoes</h3>
              <h5>Rs.1999</h5>
              <p className='text-decoration-line-through'>5999</p>
              <a href="contact.html" class="order-btn">Order Now</a>
            </div>
          </div>
        </div>
      </div>
                <Pages />

    </div>
  )
}

export default Men2
