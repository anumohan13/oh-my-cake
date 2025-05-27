import React, { use, useContext, useState } from "react";
import { myContext } from "./Context";
import Header from "./Header";
import { Navigate, useNavigate } from "react-router-dom";
function Profile() {
  const navigate = useNavigate();
  const {
    Name,
    orderDetails,
    setOrderDetails,
    cart,
    setCart,
    setLikedProducts,
    logout,
    setLogout,
    user,
    setLog_in,
    loginemail,
    loginPassword,
  } = useContext(myContext);
  const profileuser = user.filter((user) => user.email === loginemail && user.password === loginPassword);
  const orders = orderDetails.filter((order) => order.PlaceOrderEmail === loginemail);

  function log_out() {
    setOrderDetails([]);
    setCart([]);
    setLikedProducts([]);
    setLog_in(false);
    navigate("/NonuserProfile");
  }

  console.log(logout);

  return (
    <div className="profile_container">
      <Header />
      <div className="profile_header">
        <h2>Welcome, {Name.toUpperCase()} 👋</h2>
      </div>

      <div className="profile_content">
        <div className="user_card">
          <h3 className="section_title">USER DETAILS</h3>
          {profileuser.map((user, index) => (
            <div key={index} className="user_details">
              <div>
                <strong>Name:</strong> {user.name}
              </div>
              <div>
                <strong>Email:</strong> {user.email}
              </div>
              <div>
                <strong>Password:</strong> {user.password}
              </div>
            </div>
          ))}

          <button className="logout_button" onClick={log_out}>
            Logout
          </button>
        </div>

        <div className="order_card">
          <h3 className="section_title">Orders</h3>
          {orders && orders.length > 0 ? (
            orders.map((order, idx) => (
              <div key={idx} className="order_item">
                <h4>Order by: {order.PlaceOrderName}</h4>
                <p>
                  <strong>Address:</strong> {order.PlaceOrderAdress},{" "}
                  {order.PlaceOrderCity}, {order.PlaceOrderDistrict},{" "}
                  {order.PlaceOrderState} - {order.PlaceOrderPincode}
                </p>
                <p>
                  <strong>Contact:</strong> {order.PlaceOrderEmail} |{" "}
                  {order.PlaceOrderNumber}
                </p>
                <div>
                  <strong>Products:</strong>
                  {order.products && order.products.length > 0 ? (
                    <ul className="product_list">
                      {order.products.map((prod, i) => (
                        <li key={i}>
                          {prod.Name}{" "}
                          <span className="qty">(Qty: {prod.quantity})</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p>No products in this order.</p>
                  )}
                </div>
              </div>
            ))
          ) : (
            <p>No orders found.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;
