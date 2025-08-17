import React from 'react'
import img1 from "/images/logo.png"
import { Link } from 'react-router-dom'
function Header() {
  return (
    <div>
      <div className="container">
        <nav class="navbar navbar-expand-lg navbar-light bg-white">
          <div class="container-fluid">
            <a class="navbar-brand" href="/"><img src={img1} style={{ width: "90px", borderRadius: "100%" }} alt="" /></a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
              <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarSupportedContent">
              <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                <Link to={"/home"} class="nav-item">
                  <a class="NAV nav-link active" aria-current="page" href="#">Home</a>
                </Link>
                <Link to={"/men"} class="nav-item">
                  <a class="nav-link active" aria-current="page" href="#">Men</a>
                </Link>
                <Link to={"/women"} class="nav-item">
                  <a class="nav-link active" aria-current="page" href="#">Women</a>
                </Link>
                <Link to={"/kid"} class="nav-item">
                  <a class="nav-link active" aria-current="page" href="#">Kid's</a>
                </Link>

                <Link to={"/shop"} class="nav-item">
                  <a class="nav-link active" aria-current="page" href="#">Shop</a>
                </Link>
                <Link to={"/about"} class="nav-item">
                  <a class="nav-link active" aria-current="page" href="#">About</a>
                </Link>
                <Link to={"/counter"} class="nav-item">
                  <a class="nav-link active" aria-current="page" href="#">Redux</a>
                </Link>
                <Link to={"/Detail"} class="nav-item">
                  <a class="nav-link active" aria-current="page" href="#">Detail</a>
                </Link>
                <Link to={"/admin"} class="nav-item">
                  <a class="nav-link active" aria-current="page" href="#">Admin</a>
                </Link>
            

                <Link to={"/cart"} class="nav1 nav-item">
                  <a class="cart nav-link active" img aria-current="page" href="#">
                    <svg xmlns="http://www.w3.org/2000/svg" width="21" fill="currentColor" class="bi bi-bag-dash-fill" viewBox="0 0 16 16">
                      <path fill-rule="evenodd" d="M10.5 3.5a2.5 2.5 0 0 0-5 0V4h5zm1 0V4H15v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V4h3.5v-.5a3.5 3.5 0 1 1 7 0M6 9.5a.5.5 0 0 0 0 1h4a.5.5 0 0 0 0-1z" />
                    </svg>
                  </a>
                </Link>
              </ul>
              {/* <p className='cart-font' style={{marginTop:"2.9%"}}><h6>Add To cart <span>[0]</span></h6></p> */}

            </div>
          </div>
        </nav>
      </div>

    </div>
  )
}

export default Header
