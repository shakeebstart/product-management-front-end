import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import Loader from "../component/Loader";
import NavBar from "../component/NavBar";

const AddProduct = () => {
  const [formData, setFormData] = useState({
    name: "",
    sku: "",
    price: "",
    quantity: "",
    status: "active",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: "",
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrors({});

    try {
      await api.post("/api/products", formData);
      navigate("/products");
    } catch (error) {
      if (error.response?.data?.errors) {
        setErrors(error.response.data.errors);
      } else {
        console.error("Add product error:", error);
      }
      setLoading(false);
    }
  };
  return (
    <div>
      <NavBar />
      {loading && <Loader />}

      <div className="container mt-4">
        <div className="card shadow">
          <div className="card-header bg-primary text-white">
            <h2 className="mb-0">Add Product</h2>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label" htmlFor="">Product Name</label>
                <input
                  type="text"
                  name="name"
                  id=""
                  value={formData.name}
                  onChange={handleChange}
                  className="form-control"
                />
                {errors.name && <span>{errors.name[0]}</span>}
              </div>
              <div className="mb-3">
                <label className="form-label" htmlFor="">SKU</label>
                <input
                  type="text"
                  name="sku"
                  id=""
                  value={formData.sku}
                  onChange={handleChange}
                  className="form-control"
                />
                {errors.sku && <span>{errors.sku[0]}</span>}
              </div>
              <div className="mb-3">
                <label className="form-label" htmlFor="">Price</label>
                <input
                  type="number"
                  name="price"
                  id=""
                  value={formData.price}
                  onChange={handleChange}
                  className="form-control"
                />
                {errors.price && <span>{errors.price[0]}</span>}
              </div>
              <div className="mb-3">
                <label className="form-label" htmlFor="">Quantity</label>
                <input
                  type="number"
                  name="quantity"
                  id=""
                  value={formData.quantity}
                  onChange={handleChange}
                  className="form-control"
                />
                {errors.quantity && <span>{errors.quantity[0]}</span>}
              </div>
              <div className="mb-3">
                <label className="form-label" htmlFor="">Status</label>
                <select
                  name="status"
                  id=""
                  value={formData.status}
                  onChange={handleChange}
                  className="form-control"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
                {errors.status && <span>{errors.status[0]}</span>}
              </div>
              <div className="mt-3">
                <button type="submit" className="btn btn-primary">
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
export default AddProduct;
