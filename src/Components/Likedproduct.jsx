import React, { useContext } from "react";
import { myContext } from "./Context";
import Header from "./Header";

function Likedproduct() {
  const { likedProducts, setLikedProducts, cart, setCart } = useContext(myContext);

  const removeFromWishlist = (cakeName) => {
    const updatedLikedProducts = likedProducts.filter(
      (cake) => cake.Name !== cakeName
    );
    setLikedProducts(updatedLikedProducts);
  };

  const addToCart = (cake) => {
    const updatedCart = [...cart];
    const existingItem = updatedCart.find((item) => item.Name === cake.Name);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      updatedCart.push({ ...cake, quantity: 1 });
    }

    setCart(updatedCart);
  };

  return (
    <div>
      <Header />
      <h2>Liked Products</h2>
      <div className="cake_main_container">
        {likedProducts.length > 0 ? (
          likedProducts.map((cake, index) => {
            const isInCart = cart.some((item) => item.Name === cake.Name);

            return (
              <div className="cake_container" key={index}>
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
                <div className="wishlist_buttons">
                  <button
                    className="remove_btn"
                    onClick={() => removeFromWishlist(cake.Name)}
                  >
                    Remove
                  </button>
                  <button
                    className="add_to_cart_btn"
                    onClick={() => addToCart(cake)}
                    disabled={isInCart}
                  >
                    {isInCart ? "Added" : "Add to Cart"}
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <p>No liked products yet!</p>
        )}
      </div>
    </div>
  );
}

export default Likedproduct;
