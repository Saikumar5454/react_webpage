import "./Login.css";
import { useState } from "react";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="container">

      <div className="stars"></div>
      <div className="stars2"></div>

      <div className="login-card">

        <h1>Welcome Back</h1>

        <div className="input-box">
          <input type="email" placeholder="Email Address" />
        </div>

        <div className="input-box">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
          />
        </div>

        <button
          className="toggle-btn"
          onClick={() => setShowPassword(!showPassword)}
        >
          {showPassword ? "Hide Password" : "Show Password"}
        </button>

        <button className="login-btn">
          Login
        </button>

        <p className="signup">
          Don't have an account? <span>Register</span>
        </p>

      </div>

    </div>
  );
}

export default Login;