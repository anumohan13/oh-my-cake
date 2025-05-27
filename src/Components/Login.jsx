import React, { useContext } from "react";
import { myContext } from "./Context";
import { useNavigate } from "react-router-dom";

function Login() {
  const {
    loginPassword,
    setloginPassword,
    loginemail,
    setloginEmail,
    user,
    Ban,
    setLog_in,log_in
  } = useContext(myContext);
  console.log("log",log_in);
  

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!loginemail || !loginPassword) {
      alert("Please fill in both fields.");
      return;
    }

    if (loginemail === "admin@gmail.com" && loginPassword === "admin") {
      alert("Logged in as admin. Welcome!");
      navigate("/admin");
      return;
    }

    if (Ban === loginemail) {
      alert("Sorry, you have been banned.");
      return;
    }

    const userData = user.find((item) => item.email === loginemail);

    if (userData && userData.password === loginPassword) {
      alert("Logged in successfully. You are welcome!");
      setLog_in(true);
      navigate("/");
      return;
    }

    alert("Incorrect email or password. Please try again or sign up.");
    // navigate("/SIGN");
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            value={loginemail}
            onChange={(e) => setloginEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />
        </div>
        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            value={loginPassword}
            onChange={(e) => setloginPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />
        </div>
        <button  className="login-button" type="submit">Login</button>
      </form>
      <p>
        Don't have an account?{" "}
        <span
          className="signup-link"
          onClick={() => navigate("/SIGN")}
          style={{ color: "blue", cursor: "pointer" }}
        >
          Sign Up
        </span>
      </p>
    </div>
  );
}


export default Login;
