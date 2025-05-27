import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { myContext } from "./Components/Context"; 
import { Data } from "./Components/Data";

import Login from "./Components/Login";
import "./Components/Login.css";

import SignUp from "./Components/SignUp";
import "./Components/SignUp.css";

import Home from "./Components/Home";
import Menu from "./Components/Menu";

import Birthdaycake from "./Components/Birthdaycake";
import "./Components/Cake.css";

import Weddingcakes from "./Components/Weddingcakes";
import Freshcream from "./Components/Freshcream";

import Cart from "./Components/Cart";
import "./Components/Cart.css";

import Admin from "./Components/Admin";
import "./Components/Admin.css";

import User from "./Components/User";
import "./Components/User.css";

import AddProducts from "./Components/Addproducts";
import "./Components/Addproducts.css";

import Likedproduct from "./Components/Likedproduct";
import './Components/Likedproducts.css';

import Placeorder from "./Components/Placeorder";
import "./Components/Placeorder.css";

import AboutUs from "./Components/AboutUs";
import "./Components/AboutUs.css";

import OrderSuccess from "./Components/OrderSuccess";
import "./Components/OrderSuccess.css";

import Orders from "./Components/Orders";
import "./Components/Orders.css";

import Profile from "./Components/Profile";
import "./Components/Profile.css";

import Nonuserprofile from "./Components/Nonuserprofile";
import "./Components/Nonuserprofile.css";

import Bill from "./Components/Bill";
import "./Components/Bill.css";

import Details from "./Components/Details";
import AdminProductView from "./Components/AdminProductView"
import EditProducts from "./Components/EditProducts";


function App() {
  const [Name, setName] = useState("");
  const [signemail, setsignEmail] = useState("");
  const [signPassword, setSignPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loginPassword, setloginPassword] = useState("");
  const [loginemail, setloginEmail] = useState("");

  const [cart, setCart] = useState([]);
  const [cakes, setCakes] = useState(Data);
  const [user, setUsers] = useState([]);
  const [Ban, setBan] = useState("");
  const [product, setProduct] = useState([]);
  const [likedProducts, setLikedProducts] = useState([]); 
  const [like, setLiked] = useState("Like");
  const [addedToCart, setAddedToCart] = useState([]);

  const [PlaceOrderEmail, setPlaceOrderEmail] = useState("");
  const [PlaceOrderName, setPlaceOrderName] = useState("");
  const [PlaceOrderNumber, setPlaceOrderNumber] = useState("");
  const [PlaceOrderAdress, setPlaceOrderAdress] = useState("");
  const [PlaceOrderPincode, setPlaceOrderPincode] = useState("");
  const [PlaceOrderState, setPlaceOrderState] = useState("");
  const [PlaceOrderDistrict, setPlaceOrderDistrict] = useState("");
  const [PlaceOrderCity, setPlaceOrderCity] = useState("");

  const [orderDetails, setOrderDetails] = useState([]);
  const [logout, setLogout] = useState(false);
  const [log_in, setLog_in] = useState(false);
  const [editProduct, setEditProduct] = useState([]);
  const [editedProduct, setEditedProduct] = useState([]);

  const [UpdatedUrl, setUpdatedUrl] = useState("");
  const [UpdatedName, setUpdatedName] = useState("");
  const [UpdatedWeight, setUpdatedWeight] = useState("");
  const [UpdatedPrice, setUpdatedPrice] = useState("");
  const [UpdatedDescription, setUpdatedDescription] = useState("");
  const [UpdatedType, setUpdatedType] = useState("");

  const values = {
    Name, setName,
    signemail, setsignEmail,
    signPassword, setSignPassword,
    confirmPassword, setConfirmPassword,
    loginemail, setloginEmail,
    loginPassword, setloginPassword,
    cart, setCart,
    cakes, setCakes,
    user, setUsers,
    Ban, setBan,
    product, setProduct,
    likedProducts, setLikedProducts, 
    like, setLiked,
    addedToCart, setAddedToCart,
    PlaceOrderName, setPlaceOrderName,
    PlaceOrderEmail, setPlaceOrderEmail,
    PlaceOrderNumber, setPlaceOrderNumber,
    PlaceOrderAdress, setPlaceOrderAdress,
    PlaceOrderPincode, setPlaceOrderPincode,
    PlaceOrderState, setPlaceOrderState,
    PlaceOrderDistrict, setPlaceOrderDistrict,
    PlaceOrderCity, setPlaceOrderCity,
    orderDetails, setOrderDetails,
    logout, setLogout,
    log_in, setLog_in,
    editProduct, setEditProduct,
    UpdatedUrl, setUpdatedUrl,
    UpdatedName, setUpdatedName,
    UpdatedWeight, setUpdatedWeight,
    UpdatedPrice, setUpdatedPrice,
    UpdatedDescription, setUpdatedDescription,
    UpdatedType, setUpdatedType,
    editedProduct, setEditedProduct

  };

  return (
    <BrowserRouter>
      <myContext.Provider value={values}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/sign" element={<SignUp />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/userprofile" element={<Profile />} />
          <Route path="/Nonuserprofile" element={<Nonuserprofile />} />
          <Route path="/Birthdaycakes" element={<Birthdaycake />} />
          <Route path="/Weddingcakes" element={<Weddingcakes />} />
          <Route path="/Freshcream" element={<Freshcream />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/addproducts" element={<AddProducts />} />
          <Route path="/like" element={<Likedproduct />} />
          <Route path="/placeorder" element={<Placeorder />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/success" element={<OrderSuccess />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/bill" element={<Bill />} />
          <Route path="/Details/:Name" element={<Details />} />
          <Route path="/editpro" element={<EditProducts />} />
          <Route path="/USER" element={<User />} />
          <Route path="/adminproductview" element={<AdminProductView/>}/>
          
        </Routes>
      </myContext.Provider>
    </BrowserRouter>
  );
}

export default App;
