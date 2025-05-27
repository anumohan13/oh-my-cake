import React from "react";
import Header from "./Header";
import './Home.css';

function Home() {
  return (
    <div>
      <Header />
      <div className="banner">
        <div className="banner_content">
          <h1>🍰Oh My Cake ❤️</h1>
          <p>Delicious cakes and desserts made with love.</p>
          <a href="/menu" className="banner_button">Explore Menu</a>
        </div>
      </div>

     
      <div className="quote_section">
        <p>"Called to serve the king"</p>
      </div>

      
      
    </div>
  );
}

export default Home;