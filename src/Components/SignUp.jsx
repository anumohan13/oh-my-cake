import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { myContext } from "./Context";

function SignUp() {
  const {
    Name,
    setName,
    signemail,
    setsignEmail,
    signPassword,
    setSignPassword,
    confirmPassword,
    setConfirmPassword,
    user,
    setUsers,
    Ban,
  } = useContext(myContext);

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!Name || !signemail || !signPassword || !confirmPassword) {
      alert("Please fill in all fields.");
      return;
    } else if (signPassword !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    } else if (Ban === signemail) {
  alert("Sorry, you have been banned.");
  navigate("/login");
  return;
} else {
  alert("Sign Up successful! You can now log in.");
  setUsers([
    ...user,
    {
      name: Name,
      email: signemail,
      password: signPassword,
    },
  ]);
  navigate("/login");
  setName("");
  setsignEmail("");
  setSignPassword("");
  setConfirmPassword("");
  return;

}}


console.log("users",user);

  return (
    <div className="signup-container">
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            value={Name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            required
          />
        </div>
        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            value={signemail}
            onChange={(e) => setsignEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />
        </div>
        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            value={signPassword}
            onChange={(e) => setSignPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />
        </div>
        <div className="form-group">
          <label>Confirm Password:</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm your password"
            required
          />
        </div>
        <button type="submit" className="signup-button">
          Sign Up
        </button>
      </form>
    </div>
  );
}

export default SignUp;
