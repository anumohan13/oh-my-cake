import React, { useContext, useState } from "react";
import { myContext } from "./Context";
import Header from "./Header";
import { Navigate, useNavigate } from "react-router-dom";

function Cart() {
  const { cart, setCart,order,setOrder } = useContext(myContext);
  const [quantities, setQuantities] = useState(
    cart.reduce((acc, item) => ({ ...acc, [item.Name]: item.quantity }), {})
  );

  const Increment = (itemName) => {
    setQuantities((prev) => ({
      ...prev,
      [itemName]: prev[itemName] + 1,
    }));
    updateCart(itemName, 1);
  };

  const Decrement = (itemName) => {
    setQuantities((prev) => ({
      ...prev,
      [itemName]: prev[itemName] > 1 ? prev[itemName] - 1 : 1,
    }));
    updateCart(itemName, -1);
  };

  const updateCart = (itemName, change) => {
    const updatedCart = cart.map((item) =>
      item.Name === itemName
        ? { ...item, quantity: Math.max(1, item.quantity + change) }
        : item
    );
    setCart(updatedCart);
  };

  const removeItem = (itemName) => {
    const updatedCart = cart.filter((item) => item.Name !== itemName); 
    setCart(updatedCart);
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.Price * quantities[item.Name], 0);
  };
  const nav=useNavigate();

  const Buy = () => {
    if (cart.length === 0) {
      alert("Your cart is empty! Add some items to proceed.");
    } else {
      nav("/placeorder") 
    }
  };

  return (
    <div className="cart_main">
      <Header />

      <div className="cart_title">
        <h2>Your Cart</h2>
        <h3>Review the items in your cart and proceed to checkout!</h3>
      </div>

      <div className="cart_cake_main_container">
        {cart.map((item, index) => (
          <div className="cart_cake_container" key={index}>
            <img
              src={item.Image}
              alt={`Cart item: ${item.Name}`}
              width={180}
              height={180}
            />
            <div className="cart_cake_name">
              <h3>{item.Name}</h3>
            </div>
            <div className="cart_cake_name">
              <p>Price: ₹{item.Price}</p>
            </div>
            <div className="cart_cake_name">
              <p>Total: ₹{item.Price * quantities[item.Name]}</p>
            </div>
            <div className="cart_quantity-controls">
              <button
                className="cart_quantity-btn"
                onClick={() => Decrement(item.Name)}
              >
                -
              </button>
              <h3>{quantities[item.Name]}</h3>
              <button
                className="cart_quantity-btn"
                onClick={() => Increment(item.Name)}
              >
                +
              </button>
            </div>
            <div className="cart_remove">
              <button
                className="remove_btn"
                onClick={() => removeItem(item.Name)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="Buy_option">
        <div>
          <h1>Total Amount: ₹{calculateTotal()}</h1>
        </div>
        <div className="buy_btn">
          <button className="buyybtn" onClick={Buy}>
            <h3>Buy</h3>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;