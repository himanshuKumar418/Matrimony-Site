import "../components/login.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setIsLoggedIn }) {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {

   
    if (email === "him76317411@gmail.com" && password === "Rishu@7631") {

      alert("Login Successful!");

      setIsLoggedIn(true);

      navigate("/dashboard");

    } else {
      alert("Invalid Email or Password");
    }

  };

  return (
    <div className="login-page">
      <div className="login-container">

        {/* LEFT SIDE */}
        <div className="login-left">
          <h1>Welcome Back</h1>
          <p>
            Login to continue your journey and connect with your perfect match.
          </p>

          <ul>
            <li>✔ Verified Members</li>
            <li>✔ Safe & Secure Login</li>
            <li>✔ Trusted Matrimony Platform</li>
          </ul>
        </div>

      
        <div className="login-card">
          <h2>Login</h2>

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button onClick={handleLogin}>Login</button>

          <p className="register-link">
            Don’t have an account? <span>Register Free</span>
          </p>
        </div>

      </div>
    </div>
  );
}

export default Login;

