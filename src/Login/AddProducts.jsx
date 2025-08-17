
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function AddProducts() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState({
    title: "",
    category: "",
    price: "",
    mrp: "",
    image: "",
    uploadImage: "",
    brand: "",
    color: "",
    size: "",
    description: "",
  });

  function handleChange(e) {
    setData({ ...data, [e.target.id]: e.target.value });
  }

  function handleFileChange(e) {
    setData({ ...data, uploadImage: e.target.files[0] });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!id) {
      axios
        .post("https://685e75b27b57aebd2af9842f.mockapi.io/crud/Shose", data)
        .then((res) => {
          console.log("Created:", res.data);
          navigate("/admin/products");
        });
    } else {
      axios
        .put(
          "https://685e75b27b57aebd2af9842f.mockapi.io/crud/Shose/" + id,
          data
        )
        .then((res) => {
          console.log("Updated:", res.data);
          navigate("/admin/products");
        });
    }

    setData({
      title: "",
      category: "",
      price: "",
      mrp: "",
      image: "",
      uploadImage: "",
      brand: "",
      color: "",
      size: "",
      description: "",
    });
  }

  useEffect(() => {
    if (id) {
      axios
        .get("https://685e75b27b57aebd2af9842f.mockapi.io/crud/Shose/" + id)
        .then((res) => {
          setData(res.data);
        });
    }
  }, [id]);

  return (
    <div className="container-fluid py-1">
      <form className="row g-3" onSubmit={handleSubmit}>
        <div className="col-md-6">
          <label className="form-label">Title</label>
          <input
            onChange={handleChange}
            type="text"
            className="form-control"
            id="title"
            value={data.title}
            placeholder="Enter product title"
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">Category</label>
          <select
            id="category"
            className="form-select"
            value={data.category}
            onChange={handleChange}
          >
            <option value="">Choose Category...</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="kids">Kids</option>
          </select>
        </div>

        <div className="col-md-3">
          <label className="form-label">Price</label>
          <input
            onChange={handleChange}
            type="number"
            className="form-control"
            id="price"
            value={data.price}
            placeholder="Enter price"
          />
        </div>

        <div className="col-md-3">
          <label className="form-label">MRP</label>
          <input
            onChange={handleChange}
            type="number"
            className="form-control"
            id="mrp"
            value={data.mrp}
            placeholder="Enter MRP"
          />
        </div>

        <div className="col-md-3">
          <label className="form-label">Image</label>
          <input
            onChange={handleChange}
            type="text"
            className="form-control"
            id="image"
            value={data.image}
            placeholder="Enter image link"
          />
        </div>

        <div className="col-md-4">
          <label className="form-label">Upload Image</label>
          <input
            onChange={handleFileChange}
            className="form-control"
            type="file"
            id="uploadImage"
          />
        </div>

        <div className="col-md-4">
          <label className="form-label">Brand</label>
          <select
            id="brand"
            className="form-select"
            value={data.brand}
            onChange={handleChange}
          >
            <option value="">Choose Brand...</option>
            <option value="Nike">Nike</option>
            <option value="Adidas">Adidas</option>
            <option value="Jordan">Jordan</option>
          </select>
        </div>

        <div className="col-md-4">
          <label className="form-label">Color</label>
          <input
            onChange={handleChange}
            type="text"
            className="form-control"
            id="color"
            value={data.color}
            placeholder="Enter color"
          />
        </div>

        <div className="col-md-4">
          <label className="form-label">Size</label>
          <select
            id="size"
            className="form-select"
            value={data.size}
            onChange={handleChange}
          >
            <option value="">Choose Size...</option>
            <option value="6">6</option>
            <option value="7">7</option>
            <option value="8">8</option>
            <option value="9">9</option>
          </select>
        </div>

        <div className="col-12">
          <label className="form-label">Description</label>
          <textarea
            id="description"
            className="form-control"
            rows="4"
            value={data.description}
            onChange={handleChange}
            placeholder="Enter product description"
          ></textarea>
        </div>

        <center>
          <div className="col-3">
            <button type="submit" className="btn btn-primary w-100">
              {id ? "Update" : "Submit"}
            </button>
          </div>
        </center>
      </form>
    </div>
  );
}

export default AddProducts;
