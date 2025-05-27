import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';
import { myContext } from './Context';

function Header() {
  const nav = useNavigate();
  const { log_in } = useContext(myContext);

  function check() {
    nav(log_in ? "/userprofile" : "/Nonuserprofile");
  }

  return (
    <header className="header_main" style={{position:"fixed"}}>
      <div className="navigatorz">
        <div className="logo">
          <img src="https://ohmycake.in/img/logo.png" width={50} height={50} alt="Logo" />
        </div>
        <nav className="nav_links">
          <Link to="/">Home</Link>
          <Link to="/Menu">Menu</Link>
          <Link to="/Cart">Carts</Link>
          <Link to="/like">Wishlist</Link>
          <Link to="/about">About</Link>
          <button onClick={check} className="profilee-btn">Profile</button>
        </nav>
      </div>
    </header>
  );
}

export default Header;
