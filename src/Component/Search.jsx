import React, { useState } from 'react'
import img1 from "/images/search.png"
import img2 from "/images/voice-search.png"


function Search() {
  return (
    <div>
      {/* <div class="container-fluid">
    <form class=" search d-flex">
      <input class="form-control me-2" type="search" placeholder="Shop What You Want!!" label="Search"/>
      <button class="btn1 btn btn-outline-success" type="submit">Search</button>
    </form>
  </div> */}
      <div className="container">
        <nav className=' flex-div'>
          <div class="nav-middle flex-div">
            <div class=" search-box flex-div">
              <input  type="text" placeholder="Search" />
              <a href="">
                <button style={{borderColor:"transparent",backgroundColor:"white"}}>
                <img src={img1} class="search-icon" />
                </button></a>
            </div>
            <button style={{borderColor:"transparent",backgroundColor:"white"}}>
            <img src={img2} class="mick-icon" /></button>
          </div>
        </nav>
        <hr />
      </div>
    </div>
  )
}

export default Search
