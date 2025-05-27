import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from './Header';

function Nonuserprofile() {
    const nav=useNavigate()
  function login(){
    nav("/login")
  }
function SignUp(){
    nav("/sign")

}
  return (
    <div className="nonuser-container">
      <Header/>
      <div className="profile-card">
        <h2>Welcome, User</h2>
        <div className="content">
          <div className="action-box">
            <p>Already have an account?</p>
            <button onClick={login}>Login</button>
          </div>
          <div className="action-box">
            <p>Don't have an account?</p>
            <button onClick={SignUp}>Sign Up</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Nonuserprofile;
