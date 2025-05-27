import React, { useContext, useState } from "react";
import Header from "./Header";
import { myContext } from "./Context";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function Weddingcakes() {
  const {
    cakes,
    cart,
    setCart,
    likedProducts,
    setLikedProducts,
    log_in,
  } = useContext(myContext);

  const [count, setCount] = useState(1);
  const nav = useNavigate();

  const cakez = cakes.filter((cake) => cake.Type === "Wedding cake");

  const addToCart = (cake) => {
    if (!log_in) {
      nav("/Nonuserprofile");
      return;
    }

    const updatedCart = [...cart];
    const existingItem = updatedCart.find((item) => item.Name === cake.Name);

    if (existingItem) {
      existingItem.quantity += count;
    } else {
      updatedCart.push({ ...cake, quantity: count });
    }

    setCart(updatedCart);
  };

  const likeProduct = (cake) => {
    if (!likedProducts.find((item) => item.Name === cake.Name)) {
      setLikedProducts([...likedProducts, cake]);
    }
  };

  return (
    <div className="main">
      <Header />
      <div className="title">
        <h2>Wedding Cakes</h2>
        <h3 className="wedding-quote">
          <span className="quote-highlight">
            "Every love story deserves a sweet ending."
          </span>
          <br />
          Celebrate your special day with our{" "}
          <span className="quote-highlight">exquisite wedding cakes</span>,
          <br />
          crafted to perfection for your{" "}
          <span className="quote-highlight">happily ever after.</span>
        </h3>
      </div>

      <div className="cake_main_container">
        {cakez.map((cake, index) => {
          const isInCart = cart.some((item) => item.Name === cake.Name);
          const isLiked = likedProducts.some((item) => item.Name === cake.Name);

          return (
            <div className="cake_container" key={index}>
              <Link to={`/Details/${cake.Name}`} style={{ textDecoration: "none" }}>
                <img
                  src={cake.Image}
                  alt={`Cake named ${cake.Name}`}
                  width={180}
                  height={180}
                />
              
              <div className="cake_name">
                <h3>{cake.Name}</h3>
              </div>
              <div className="cake_name">
                <p>{cake.Weight}</p>
              </div>
              <div className="cake_name">
                <p>₹{cake.Price}</p>
              </div>
              </Link>

              <div className="like_cart">
                <button onClick={() => likeProduct(cake)}>
                  {isLiked ? "Liked" : "Like"}
                </button>
                <div className="cart">
                <button
                  onClick={() => addToCart(cake)}
                  disabled={isInCart}
                >
                  {isInCart ? "Added" : "Add to Cart"}
                </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Weddingcakes;
