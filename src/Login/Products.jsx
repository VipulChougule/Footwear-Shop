

import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Products() {
  const [newData, setnewData] = useState([]);

  function loadData() {
    axios
      .get("https://685e75b27b57aebd2af9842f.mockapi.io/crud/Shose")
      .then((res) => {
        setnewData(res.data);
      });
  }
  useEffect(() => {
    loadData();
  }, []);

  function handleDelete(id) {
    axios
      .delete("https://685e75b27b57aebd2af9842f.mockapi.io/crud/Shose/" + id)
      .then((res) => {
        console.log(res.data);
        loadData();
      });
  }

  console.log(newData);

  return (
    <>
      <div className="row">
        <div className="container">
          {/* <div className="col-lg-1"></div> */}
          <div className="col-lg-12">
            <table class="table">
              <thead>
                <tr>
                  <th scope="col">No</th>
                  <th scope="col">Image</th>
                  <th scope="col">Title</th>
                  <th scope="col">Category</th>
                  <th scope="col">Price</th>
                  <th scope="col">Mrp</th>
                  <th scope="col">Brand</th>
                  <th scope="col">color</th>
                  <th scope="col">Size</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody>
                
                {newData.map((item, i) => {
                  return (
                    <tr key={i}>
                      <th scope="row">{i + 1}</th>
                      <td>
                        <img
                          src={item.image}
                          alt=""
                          style={{ width: "100px " }}
                        />
                      </td>
                      <td>{item.title}</td>
                      <td>{item.category}</td>
                      <td>{item.price}</td>
                      <td>{item.mrp}</td>
                      <td>{item.brand}</td>
                      <td>{item.color}</td>
                      <td>{item.size}</td>

                      <td>
                        <Link to={"/dashboard/addproduct/" + item.id}>
                          <button className="btn btn-primary me-1">Edit</button>
                        </Link>
                        {/* <button className="btn btn-primary me-1">Edit</button> */}
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="btn btn-danger"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {/* <div className="col-lg-1"></div> */}
    </>
  );
}
export default Products;