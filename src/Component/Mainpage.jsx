import React from 'react'

import img1 from "/images/imgcaro5.jpg"
import img2 from "/images/imgcaro6.jpg"
import img3 from "/images/kid/kidscaro1.jpg"

function Mainpage() {
  return (
    <div>
      <div className="container">
        <div
          id="carouselExampleFade"
          className="carousel slide carousel-fade"
          data-bs-ride="carousel"
          data-bs-interval="2000" // 3000ms = 3 seconds between slides
        >
          <div className="carousel-inner">
            <div className="carousel-item active">
              <a href="/shop/womenpro">
              <img src={img1} className="d-block w-100" alt="Slide 1" />
              </a>
               <div class="overlay-text fade-in-up">
                <h2>Huge Sale</h2>
                <p>Up to 50% Off</p>
                <p>Big sale sandals</p>
                <button>Shop Collection</button>
              </div>
            </div>

            <div className="carousel-item">
              <a href="/shop/menpro">
              <img src={img2} className="d-block w-100" alt="Slide 2" />
              </a>
              <div class="overlay-text fade-in-up">
                <h2>Big Sale</h2>
                <p>Up to 25% off</p>
                <p>New stylish shoes for men</p>
                <button>Shop Collection</button>
              </div>
            </div>

            <div className="carousel-item">
              <a href="/shop/kidpro">
              <img src={img3} className="d-block w-100" alt="Slide 3" />
              </a>
              <div class="overlay-text fade-in-up">
                <h2>Huge Sale</h2>
                <p>Up to 50% Off</p>
                <p>Big sale For Childer's</p>
                <button>Shop Collection</button>
              </div>
            </div>
          </div>
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExampleFade"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carouselExampleFade"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
       </div>
    </div>
  )
}

export default Mainpage
