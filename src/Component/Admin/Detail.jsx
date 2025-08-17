import React from 'react'
import { data } from 'react-router-dom';



function init() {
  const inputs = document.querySelectorAll("input[name='rating']");

  inputs.forEach(setRating)

  function setRating(input) {
    input.addEventListener('change', clickHandler)
  }

  function clickHandler(event) {
    if (event.target.checked) {
      console.log(event.target.value);
    }
  }
};
function Detail() {

  return (
    <div>
      <div className="container">
        <div className="row">
          <div className="col-lg-5">
            <div class="pic gallery-grid">
              <a href="/shop/menpro">
                <img className='img ' style={{ width: "80%" }} src={data.image} alt="" />

              </a>
                          <a href="/shop" class="btn2 btn mt-2">Order Now</a>
                          <a href="/shop" class="btn3 btn mt-2">Add To Cart</a>

            </div>
          </div>
          <div className="col-lg-7">
            <h1>Mens Fancy Shoes</h1>
            <h3 style={{ color: "ThreeDHighlight" }}>₹1999/-</h3>
            <div class="star-rating">
              <div class="row">
                <div class="col-lg-7">
                  <fieldset class="rating">
                    <input type="radio" id="star5" name="rating" value="5" />
                    <label class="full" for="star5" title="Awesome - 5 stars"></label>

                    <input type="radio" id="star4half" name="rating" value="4.5" />
                    <label class="half" for="star4half" title="Pretty good - 4.5 stars"></label>

                    <input type="radio" id="star4" name="rating" value="4" />
                    <label class="full" for="star4" title="Pretty good - 4 stars"></label>


                    <input type="radio" id="star3half" name="rating" value="3.5" />
                    <label class="half" for="star3half" title="Meh - 3.5 stars"></label>


                    <input type="radio" id="star3" name="rating" value="3" />
                    <label class="full" for="star3" title="Meh - 3 stars"></label>

                    <input type="radio" id="star2half" name="rating" value="2.5" />
                    <label class="half" for="star2half" title="Kinda bad - 2.5 stars"></label>

                    <input type="radio" id="star2" name="rating" value="2" />
                    <label class="full" for="star2" title="Kinda bad - 2 stars"></label>

                    <input type="radio" id="star1half" name="rating" value="1.5" />
                    <label class="half" for="star1half" title="Meh - 1.5 stars"></label>

                    <input type="radio" id="star1" name="rating" value="1" />
                    <label class="full" for="star1" title="Sucks big time - 1 star"></label>

                    <input type="radio" id="starhalf" name="rating" value="0.5" />
                    <label class="half" for="starhalf" title="Sucks big time - 0.5 stars"></label>
                  </fieldset>
                </div>
              </div>
            </div>

            (74 Rating)

            <p style={{ textAlign: "left" }}>
              Even the all-powerful Pointing has no control about the blind texts it is an almost unorthographic life One day however a small line of blind text by the name of Lorem Ipsum decided to leave for the far World of Grammar.
            </p>
            <p >
              <b>
                Avaliable Offers!!
              </b>
            </p>
            <p>
              <i class="fa-solid fa-tag" style={{ color: "#3fff0a"}}> </i>
              Bank Offer5% cashback on Flipkart Axis Bank Credit Card upto ₹4,000 per statement quarter
            </p>
            <p>
              <i class="fa-solid fa-tag" style={{ color: "#3fff0a" }}> </i>
              Bank Offer5% cashback on Axis Bank Flipkart Debit Card up to ₹750
            </p>
            <p>
              <i class="fa-solid fa-tag" style={{ color: "#3fff0a" }}> </i>
              Bank Offer10% off up to ₹250 on Axis Bank Credit Card Txn. Min Txn Value ₹2000
            </p>
            <p>
              <i class="fa-solid fa-tag" style={{ color: "#3fff0a" }}> </i>
              Special PriceGet extra 39% off (price inclusive of cashback/coupon)
            </p>
            <div class="">
              <a href="#one" class="" data-bs-toggle="collapse">
                read more!!</a>
            </div>
            <div id="one" class="collapse" data-bs-parent="#parent">
              <div class="card-body">
                <p>
                  <i class="fa-solid fa-tag" style={{ color: "#3fff0a" }}> </i>
                  Bank Offer5% cashback on Axis Bank Flipkart Debit Card up to ₹750
                </p>
                <p>
                  <i class="fa-solid fa-tag" style={{ color: "#3fff0a" }}> </i>
                  Bank Offer10% off up to ₹250 on Axis Bank Credit Card Txn. Min Txn Value ₹2000
                </p>
                <p>
                  <i class="fa-solid fa-tag" style={{ color: "#3fff0a" }}> </i>
                  Special PriceGet extra 39% off (price inclusive of cashback/coupon)
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>





    </div>
  )
}

export default Detail
