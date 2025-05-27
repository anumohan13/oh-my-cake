import React, { useContext, useState } from "react";
import Header from "./Header";
import { myContext } from "./Context";
import { Navigate, useNavigate } from "react-router-dom";

function Placeorder() {
  const {
    PlaceOrderEmail,
    setPlaceOrderEmail,
    PlaceOrderName,
    setPlaceOrderName,
    PlaceOrderNumber,
    setPlaceOrderNumber,
    PlaceOrderAdress,
    setPlaceOrderAdress,
    PlaceOrderPincode,
    setPlaceOrderPincode,
    PlaceOrderState,
    setPlaceOrderState,
    PlaceOrderDistrict,
    setPlaceOrderDistrict,
    PlaceOrderCity,
    setPlaceOrderCity,
  } = useContext(myContext);
  const nav=useNavigate();

  const [paymentMethod, setPaymentMethod] = useState("");

const {orderDetails,setOrderDetails, cart,setCart,setLikedProducts} = useContext(myContext)


const handleSubmit = (e) => {
  e.preventDefault();

  alert(`Order placed successfully with payment method: ${paymentMethod}`);
  nav("/success")
   setCart([]);
   setLikedProducts([]);
   setPlaceOrderName("");
   setPlaceOrderAdress("");
    setPlaceOrderCity("");
    setPlaceOrderDistrict("");
    setPlaceOrderState("");
    setPlaceOrderPincode("");
    setPlaceOrderEmail("");
    setPlaceOrderNumber("");
  setPaymentMethod("");
  
setOrderDetails(prev => [
  ...prev,
  {    PlaceOrderName,
    PlaceOrderAdress,
    PlaceOrderCity,
    PlaceOrderDistrict,
    PlaceOrderState,
    PlaceOrderPincode,
    PlaceOrderEmail,
    PlaceOrderNumber,
    products: cart 
  }
]);
  console.log(orderDetails);
};
 

  return (
    <div>
      <Header />
      <div className="placeorder-container">
        <h2>Place your order</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name:</label>
            <input
              type="text"
              value={PlaceOrderName}
              onChange={(e) => setPlaceOrderName(e.target.value)}
              placeholder="Enter your Name"
              required
            />
          </div>
          <div className="form-group">
            <label>Address:</label>
            <input
              type="text"
              value={PlaceOrderAdress}
              onChange={(e) => setPlaceOrderAdress(e.target.value)}
              placeholder="Enter your Address"
              required
            />
          </div>
          <div className="form-group">
            <label>City:</label>
            <input
              type="text"
              value={PlaceOrderCity}
              onChange={(e) => setPlaceOrderCity(e.target.value)}
              placeholder="Enter your City"
              required
            />
          </div>
          <div className="form-group">
            <label>District:</label>
            <input
              type="text"
              value={PlaceOrderDistrict}
              onChange={(e) => setPlaceOrderDistrict(e.target.value)}
              placeholder="Enter your District"
              required
            />
          </div>
          <div className="form-group">
            <label>State:</label>
            <input
              type="text"
              value={PlaceOrderState}
              onChange={(e) => setPlaceOrderState(e.target.value)}
              placeholder="Enter your State"
              required
            />
          </div>
          <div className="form-group">
            <label>Pincode:</label>
            <input
              type="text"
              value={PlaceOrderPincode}
              onChange={(e) => setPlaceOrderPincode(e.target.value)}
              placeholder="Enter your Pincode"
              required
            />
          </div>
          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              value={PlaceOrderEmail}
              onChange={(e) => setPlaceOrderEmail(e.target.value)}
              placeholder="Enter your Email"
              required
            />
          </div>
          <div className="form-group">
            <label>Phone Number:</label>
            <input
              type="text"
              value={PlaceOrderNumber}
              onChange={(e) => setPlaceOrderNumber(e.target.value)}
              placeholder="Enter your Phone Number"
              required
            />
          </div>
          <div className="form-group">
            <label>Payment Method:</label>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              required
            >
              <option value="" disabled>
                Select Payment Method
              </option>
            
              <option value="Cash on Delivery">Cash on Delivery</option>
            </select>
          </div>
          <button type="submit" className="placeorder-button">
            Place Order
          </button>
        </form>
      </div>
    </div>
  );
}

export default Placeorder;