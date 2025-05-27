import React, { useContext } from 'react';
import './Orders.css';
import { myContext } from './Context';

function Orders() {
  const { orderDetails,cart } = useContext(myContext);
 

  return (
    <div className="orders-container">
      <h2 className="orders-header">Orders</h2>
      <table className="orders-table">
        <thead>
          <tr>
            <th>Customer</th>
            <th>Address</th>
            <th>City</th>
            <th>District</th>
            <th>State</th>
            <th>Pincode</th>
            <th>Email</th>
            <th>Phone Number</th>
            <th>Product</th>

          </tr>
        </thead>
  
<tbody>
  {orderDetails.map((item, index) => (
    <tr key={index}>
  <td>{item.PlaceOrderName}</td>
  <td>{item.PlaceOrderAdress}</td>
  <td>{item.PlaceOrderCity}</td>
  <td>{item.PlaceOrderDistrict}</td>
  <td>{item.PlaceOrderState}</td>
  <td>{item.PlaceOrderPincode}</td>
  <td>{item.PlaceOrderEmail}</td>
  <td>{item.PlaceOrderNumber}</td>
  <td>
  {item.products && item.products.length > 0 ? (
  <ul>
    {item.products.map((prod, i) => (
      <li key={i}>
        {prod.Name} (Qty: {prod.quantity})
      </li>
    ))}
  </ul>
) : (
  "No products"
)}
  </td>
</tr>
  ))}
</tbody>

      </table>
    </div>
  );
}

export default Orders;
