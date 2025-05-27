import React, { useContext } from "react";
import { myContext } from "./Context";
import Header from "./Header";

function Bill() {
  const { orderDetails } = useContext(myContext);

  // Get the latest order
  const latestOrder = orderDetails[orderDetails.length - 1];

  if (!latestOrder) {
    return (
      <div>
        <Header />
        <h2>No order found</h2>
      </div>
    );
  }

  const {
    PlaceOrderName,
    PlaceOrderAdress,
    PlaceOrderCity,
    PlaceOrderDistrict,
    PlaceOrderState,
    PlaceOrderPincode,
    PlaceOrderEmail,
    PlaceOrderNumber,
    paymentMethod,
    products
  } = latestOrder;

  const totalAmount = products.reduce(
    (sum, product) => sum + product.Price * product.quantity,
    0
  );

  return (
    <div className="bill-container">
      <Header />
      <h2>Order Invoice</h2>
      <hr />
      
      <h3>Customer Details</h3>
      <p><strong>Name:</strong> {PlaceOrderName}</p>
      <p><strong>Email:</strong> {PlaceOrderEmail}</p>
      <p><strong>Phone:</strong> {PlaceOrderNumber}</p>
      <p><strong>Address:</strong> {PlaceOrderAdress}, {PlaceOrderCity}, {PlaceOrderDistrict}, {PlaceOrderState} - {PlaceOrderPincode}</p>
      <p><strong>Payment Method:</strong> {paymentMethod}</p>

      <hr />

      <h3>Product Details</h3>
      <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Cake Name</th>
            <th>Weight</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Subtotal</th>
          </tr>
        </thead>
        <tbody>
          {products.map((cake, index) => (
            <tr key={index}>
              <td>{cake.Name}</td>
              <td>{cake.Weight}</td>
              <td>₹{cake.Price}</td>
              <td>{cake.quantity}</td>
              <td>₹{cake.Price * cake.quantity}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3 style={{ marginTop: "20px" }}>Total Amount: ₹{totalAmount}</h3>
    </div>
  );
}

export default Bill;
