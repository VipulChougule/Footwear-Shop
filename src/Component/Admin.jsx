// import React from 'react'
// import { Outlet } from 'react-router-dom'

// function Admin() {
//   return (
//     <div>
//       <div className="container">
//         <div className="row">
//           <div class="side-bar col-lg-2">
//             <div class="shortcut-links">
//               <a className='anch' href="/admin/dashbord"> <p>Dashbord</p></a>
//               <a className='anch' href="/admin/products"> <p>Products</p></a>
//               <a className='anch' href="/admin/addproducts"> <p>Add Products</p></a>
//               <a className='anch' href="/admin/crud"> <p>Crud</p></a>
//               <a className='anch' href="/admin/logout"> <p>Logout</p></a>

//             </div>
//           </div>
//           <div className="col-lg-10">
//             <Outlet />
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Admin


import React from "react";
import { Outlet, Link } from "react-router-dom";


function Admin() {
  return (
    <div className="container-fluid">
      <div className="row">
        {/* Sidebar */}
        <div className="side-bar col-lg-2">
          <div className="shortcut-links">
            <Link className="anch" to="/admin/dashbord">Dashboard</Link>
            <Link className="anch" to="/admin/products">Products</Link>
            <Link className="anch" to="/admin/addproducts">Add Products</Link>
            <Link className="anch" to="/admin/crud">Crud</Link>
            <Link className="anch logout" to="/admin/logout">Logout</Link>
          </div>
        </div>

        {/* Main Content */}
        <div className="col-lg-10 main-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default Admin;

