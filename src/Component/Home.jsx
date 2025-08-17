import React from 'react'
import img1 from "/images/men/img9.jpg"
import img2 from "/images/women/imgw4.jpg"



function Home() {
  return (
    <div>

      <div class="container">

        <section class="hero fade-in-up delay-1">
          <h1 class="fade-in-up delay-2">Shoes's<br />Men's and Womens</h1>
          <div class="hero-buttons fade-in-up delay-3">
            <a href="/shop" class="btn1 btn">Order Now</a>
          </div>
        </section>


        <p className='lead container-fluid' style={{ textAlign: "center", margin: "2%", fontSize: "40px" }}>
          Bigg!!!! SALE IN INDIA : SUMMER SALE
        </p>
        <div class="pic gallery-grid">
          <a href="/shop/menpro">
            <img className='img' src={img1} alt="" />
          </a>
          <a href="/shop/womenpro">
            <img className='img1' src={img2} alt="" />
          </a>
          </div>
      </div>

    </div>
  )
}

export default Home


// started with a simple idea   : Create quality, well-designed products that I wanted myself.