import React from 'react'
function Dashbord() {
  return (
    <div>
      <div className=" row">
      <div className="col-lg-3">
        <div class="menu-card " style={{marginLeft:"10%",backgroundColor:"ButtonFace"}} >
          <center>
            <svg xmlns="http://www.w3.org/2000/svg" width="40%" color='black' fill="currentColor" class="bi bi-people-fill" viewBox="0 0 16 16">
              <path d="M7 14s-1 0-1-1 1-4 5-4 5 3 5 4-1 1-1 1zm4-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6m-5.784 6A2.24 2.24 0 0 1 5 13c0-1.355.68-2.75 1.936-3.72A6.3 6.3 0 0 0 5 9c-4 0-5 3-5 4s1 1 1 1zM4.5 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5" />
            </svg>
        
            <hr />

            <p className='text-decoration-line-through'></p>
            <a class="order-btn" >Users</a>
          </center>
        </div>
      </div>

      <div className="col-lg-3">
        <div class="menu-card " style={{ marginLeft:"30%",backgroundColor:"ButtonFace" }} >
          <center>
            <svg xmlns="http://www.w3.org/2000/svg" width="40%" color='black' fill="currentColor" class="bi bi-bag-dash-fill" viewBox="0 0 16 16">
              <path fill-rule="evenodd" d="M10.5 3.5a2.5 2.5 0 0 0-5 0V4h5zm1 0V4H15v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V4h3.5v-.5a3.5 3.5 0 1 1 7 0M6 9.5a.5.5 0 0 0 0 1h4a.5.5 0 0 0 0-1z" />
            </svg>
            <hr />

            <p className='text-decoration-line-through'></p>
            <a class="order-btn" href='/admin/products' >Products</a>
          </center>
        </div>
      </div>

      <div className="col-lg-3">
        <div class="menu-card " style={{ marginLeft:"50%",backgroundColor:"ButtonFace"}} >
          <center>
            <svg xmlns="http://www.w3.org/2000/svg" width="40%" color='black' fill="currentColor" class="bi bi-cart2" viewBox="0 0 16 16">
              <path d="M0 2.5A.5.5 0 0 1 .5 2H2a.5.5 0 0 1 .485.379L2.89 4H14.5a.5.5 0 0 1 .485.621l-1.5 6A.5.5 0 0 1 13 11H4a.5.5 0 0 1-.485-.379L1.61 3H.5a.5.5 0 0 1-.5-.5M3.14 5l1.25 5h8.22l1.25-5zM5 13a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0m9-1a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-2 1a2 2 0 1 1 4 0 2 2 0 0 1-4 0" />
            </svg>
            <hr />

            <p className='text-decoration-line-through'></p>
            <a class="order-btn" >Order</a>
          </center>
        </div>
      </div>
      </div>
    </div>
  )
}

export default Dashbord
