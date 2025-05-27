import React, { useState, useContext } from "react";
import { myContext } from "./Context";

function AddProducts() {
  const { cakes, setCakes } = useContext(myContext); 
  const [product, setProduct] = useState({
    Name: "",
    Type: "",
    Weight: "",
    Price: "",
    Image: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!product.Name || !product.Type || !product.Weight || !product.Price || !product.Image) {
      alert("Please fill in all fields.");
      return;
    }

    setCakes([...cakes, product]); 
    alert("Product added successfully!");
    setProduct({ Name: "", Type: "", Weight: "", Price: "", Image: "" });
  };

  return (
    <div className="add-products-container">
      <h2>Add New Product</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            name="Name"
            value={product.Name}
            onChange={handleChange}
            placeholder="Enter product name"
            required
          />
        </div>
        <div className="form-group">
          <label>Type:</label>
          <input
            type="text"
            name="Type"
            value={product.Type}
            onChange={handleChange}
            placeholder="Enter product type (e.g., Birthday cake)"
            required
          />
        </div>
        <div className="form-group">
          <label>Weight:</label>
          <input
            type="text"
            name="Weight"
            value={product.Weight}
            onChange={handleChange}
            placeholder="Enter product weight (e.g., 1kg)"
            required
          />
        </div>
        <div className="form-group">
          <label>Price:</label>
          <input
            type="number"
            name="Price"
            value={product.Price}
            onChange={handleChange}
            placeholder="Enter product price"
            required
          />
        </div>
        <div className="form-group">
          <label>Image URL:</label>
          <input
            type="text"
            name="Image"
            value={product.Image}
            onChange={handleChange}
            placeholder="Enter product image URL"
            required
          />
        </div>
        <button type="submit" className="add-product-button">
          Add Product
        </button>
      </form>
    </div>
  );
}

export default AddProducts;