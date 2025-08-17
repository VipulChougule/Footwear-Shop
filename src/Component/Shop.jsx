import { Outlet } from 'react-router-dom'

function Shop() {
  return (


    <div>
      <div className="container">
        <div className="row">
          <div class="side-bar col-lg-1">
            <div class="shortcut-links">
              <a className='anch' href="/shop"> <p>All Produsts</p></a>
              <a className='anch' href="/shop/menpro"> <p>Men</p></a>
              <a className='anch' href="/shop/womenpro"> <p>Women</p></a>
              <a className='anch' href="/shop/kidpro "> <p>kids</p></a>
            </div>
          </div>
          <div className="col-lg-10">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  )
}
export default Shop
