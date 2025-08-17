import React from 'react'
import img1 from "/images/about2.jpg"
import img2 from "/images/about3.jpg"
import img3 from  "/images/about5.jpg"

function About() {
  return (
    <div>
      <section class="about-section">
        <div class="container">
          <div class="about-image fade-in-left delay-1 ">
            <img src={img1} alt="Chef cooking at Bite Metro" />
          </div>
          <div class="about-text fade-in-right delay-1 ">
            <h1>About <br />Jorden</h1>
            <p>
              Air Jordan is a line of basketball and sportswear shoes produced by Nike, Inc. Related apparel and accessories are marketed under Jordan Brand.
            </p>
            <p>
              Whether you're here for our signature meals or just stopping by for a bite, it should feel like home—it should taste like home.
            </p>
          </div>
        </div>
      </section>


      <section class="about-section">
        <div class="container">
          <div class="about-text fade-in-right delay-2 ">
            <h1>About <br />Adidas</h1>
            <p>
              Bite Metro was born from a love of bold, urban flavors and cozy culinary experiences. Nestled in the heart of the city, our restaurant brings together gourmet techniques and metro-inspired dishes that satisfy every craving.
            </p>
            <p>
              Whether you're here for our signature meals or just stopping by for a bite, it should feel like home—it should taste like home.
            </p>
          </div>
          <div class="about-image fade-in-left delay-2 ">
            <img src={img2} alt="Chef cooking at Bite Metro" />
          </div>
        </div>
      </section>

      <section class="about-section">
        <div class="container">
          <div class="about-image fade-in-left delay-1 ">
            <img src={img3} alt="Chef cooking at Bite Metro" />
          </div>
          <div class="about-text fade-in-right ">
            <h1>About <br />Formal Shoe's</h1>
            <p>
              Bite Metro was born from a love of bold, urban flavors and cozy culinary experiences. Nestled in the heart of the city, our restaurant brings together gourmet techniques and metro-inspired dishes that satisfy every craving.
            </p>
            <p>
              Whether you're here for our signature meals or just stopping by for a bite, it should feel like home—it should taste like home.
            </p>
          </div>
        </div>
      </section>
      
    </div>
  )
}

export default About
