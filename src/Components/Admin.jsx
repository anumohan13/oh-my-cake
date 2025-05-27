import React from "react";
import { useNavigate } from "react-router-dom";
import AddProducts from "./Addproducts";
function Admin() {
  const navigate = useNavigate();
  function Users(){
    navigate("/USER");
    }
     function AddProducts(){
      navigate("/addproducts");
  }
  function Orders(){
    navigate("/orders")
  }
  function Adminproductview(){
    navigate("/adminproductview")
  }
  return (
    <div className="admin-container">
      <h2>Admin Dashboard</h2>
      <div className="admin-content">
        <p>Welcome, Admin!</p>
        <p>Here you can manage users, view orders, and update products.</p>
        <div className="admin-actions">
          <button className="admin-button" onClick={Users}>Manage Users</button>
          <button className="admin-button" onClick={Orders}>View Orders</button>
          <button className="admin-button" onClick={AddProducts}>Update Products</button>
          <button className="admin-button" onClick={Adminproductview}>View Products</button>
        </div>
      </div>
    </div>
  );
}

export default Admin;