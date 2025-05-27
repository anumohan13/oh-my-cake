import Header from "./Header";
import { myContext } from "./Context";
import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Birthdaycake() {
  const { cakes, cart, setCart, likedProducts, setLikedProducts, log_in } =
    useContext(myContext);

  const [count, setCount] = useState(1);
  const nav = useNavigate();

  const cakez = cakes.filter((cake) => cake.Type === "Birthday cake");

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

  const liked = (cake) => {
    const isLiked = likedProducts.some((product) => product.Name === cake.Name);
    if (!isLiked) {
      setLikedProducts([...likedProducts, cake]);
    }
  };

  return (
    <div className="main">
      <Header />

      <div className="title">
        <h2>Kids Birthday Cakes</h2>
        <h3>Explore our delightful collection of kids' birthday cakes!</h3>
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
                <div className="like">
                  <button onClick={() => liked(cake)}>
                    {isLiked ? "Liked" : "Like"}
                  </button>
                </div>
                <div className="cart">
                  <button onClick={() => addToCart(cake)} disabled={isInCart}>
                    <h5>{isInCart ? "Added" : "Add to Cart"}</h5>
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

export default Birthdaycake;
