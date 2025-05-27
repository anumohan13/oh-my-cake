import React, { useContext } from 'react';
import { useParams } from 'react-router-dom';
import { myContext } from './Context';
import Header from './Header';
import "./Details.css"

function Details() {
  const { Name } = useParams();
  const { cakes } = useContext(myContext);

  const cake = cakes.find(c => c.Name === Name);




  return (
    <div>
      <Header />
      <div className="Details_cake_container">
        <img
          src={cake.Image}
          alt={`Cake named ${cake.Name}`}
          width={180}
          height={180}
        />
        <div className="Details_cake_name">
          <h3>{cake.Name}</h3>
          <p>{cake.Weight}</p>
          <p>₹{cake.Price}</p>
          <p>{cake.Description}</p>
        </div>
      </div>
    </div>
  );
}

export default Details;
