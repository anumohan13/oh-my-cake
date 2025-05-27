import React, { useContext, useState } from "react";
import { myContext } from "./Context";
import "./EditProducts.css";

function EditProducts() {
  const {
    editProduct,
    cakes,
    setCakes,
  } = useContext(myContext);


  const [UpdatedUrl, setUpdatedUrl] = useState(editProduct?.Image || "");
  const [UpdatedName, setUpdatedName] = useState(editProduct?.Name || "");
  const [UpdatedWeight, setUpdatedWeight] = useState(editProduct?.Weight || "");
  const [UpdatedPrice, setUpdatedPrice] = useState(editProduct?.Price || "");
  const [UpdatedDescription, setUpdatedDescription] = useState(editProduct?.Description || "");
  const [UpdatedType, setUpdatedType] = useState(editProduct?.Type || "");

  if (!editProduct) {
    return <div>Loading product to edit...</div>;
  }

  const saveProduct = () => {
    const updatedProduct = {
      ...editProduct,
      Image: UpdatedUrl,
      Name: UpdatedName,
      Weight: UpdatedWeight,
      Price: UpdatedPrice,
      Description: UpdatedDescription,
      Type: UpdatedType,
    };

    const updatedCakes = cakes.map((cake) =>
      cake.Name === editProduct.Name ? updatedProduct : cake
    );

    setCakes(updatedCakes);
    alert("Product saved successfully!");
  };

  return (
    <div className="editproductmain">
      <center>
        <h3 className="editproduct_title">Edit or Enter the Products</h3>
      </center>

      <div className="editproduct_cake_main_container">
        <div className="editproduct_cake_container" key={editProduct.id || editProduct.Name}>
          <img
            src={UpdatedUrl}
            alt={`Cake named ${UpdatedName}`}
            width={250}
            height={250}
          />

          <div className="editproduct_cake_name">
            <input
              type="text"
              placeholder="Enter or edit image URL"
              value={UpdatedUrl}
              onChange={(e) => setUpdatedUrl(e.target.value)}
            />
          </div>

          <div className="editproduct_cake_name">
            <h3>{UpdatedName}</h3>
            <div>
              <input
                type="text"
                placeholder="Enter or edit cake name"
                value={UpdatedName}
                onChange={(e) => setUpdatedName(e.target.value)}
              />
            </div>

            <p>{UpdatedWeight}</p>
            <div>
              <input
                type="text"
                placeholder="Enter or edit weight"
                value={UpdatedWeight}
                onChange={(e) => setUpdatedWeight(e.target.value)}
              />
            </div>

            <p>₹{UpdatedPrice}</p>
            <div>
              <input
                type="text"
                placeholder="Enter or edit price"
                value={UpdatedPrice}
                onChange={(e) => setUpdatedPrice(e.target.value)}
              />
            </div>

            <p>{UpdatedDescription}</p>
            <div>
              <input
                type="text"
                placeholder="Enter or edit description"
                value={UpdatedDescription}
                onChange={(e) => setUpdatedDescription(e.target.value)}
              />
            </div>

            <p>{UpdatedType}</p>
            <div>
              <input
                type="text"
                placeholder="Enter or edit category"
                value={UpdatedType}
                onChange={(e) => setUpdatedType(e.target.value)}
              />
            </div>
          </div>

          <div>
            <button className="editproduct_cake_button" onClick={saveProduct}>
              SAVE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditProducts;
