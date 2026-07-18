import React from "react";
import "./CSS/LoginSignUp.css";

function LoginSignUp() {
  return (
    <div className="login-signup">
      <div className="login-signup-container">
        <h1>Sign Up</h1>

        <div className="login-signup-fields">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Email Address" />
          <input type="password" placeholder="Password" />
        </div>

        <button>Create Account</button>

        <p className="login-signup-login">
          Already have an account? <span>Login here</span>
        </p>

        <div className="login-signup-agree">
          <input type="checkbox" />
          <p>
            By continuing, I agree to the Terms of Use & Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginSignUp;
