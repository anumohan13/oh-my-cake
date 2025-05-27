import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { myContext } from "./Context";

function Adminproductview() {
  const { cakes, editProduct, setEditProduct } = useContext(myContext);
  const navigate = useNavigate();

  const Bdaycakes = cakes.filter((cake) => cake.Type === "Birthday cake");
  const Weddingcakes = cakes.filter((cake) => cake.Type === "Wedding cake");

  function edit(cake) {
    setEditProduct(cake);
    navigate("/editpro");
    console.log("viewproduct:1", cake);
  }


  return (
    <div>
      <center>
        <h2>Your productss</h2>
        
      </center>

      <div>
        <h3 className="editproduct_title">Birthday Cakes</h3>
      </div>

      <div className="cake_main_container">
        {Bdaycakes.map((cake) => (
          <div className="cake_container" key={cake.id || cake.Name}>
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
            <div className="cake_name">
              <button onClick={() => edit(cake)}>Edit</button>
            </div>
          </div>
        ))}
      </div>

      <div className="wedding-cakes">
        <div>
          <h3 className="editproduct_title">Wedding Cakes</h3>
        </div>

        <div className="cake_main_container">
          {Weddingcakes.map((cake) => (
            <div className="cake_container" key={cake.id || cake.Name}>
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
              <div className="cake_name">
                <button onClick={() => edit(cake)}>Edit</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Adminproductview;
