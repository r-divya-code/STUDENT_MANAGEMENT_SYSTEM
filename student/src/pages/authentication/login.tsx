import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaGraduationCap,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import "./login.css";

const Login: React.FC = () => {
  // ---------------- Login ----------------
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // ---------------- Show Password ----------------
  const [showPassword, setShowPassword] = useState(false);

  // ---------------- Navigation ----------------
  const navigate = useNavigate();

  // ---------------- Login Function ----------------
  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter Email and Password");
      return;
    }

    alert("Login Successful!");
    navigate("/dashboard");
  };

  return (
    <div className="login-container">
      <div className="login-card">

        {/* Logo */}
        <div className="logo">
          <FaGraduationCap size={90} color="#f7b731" />
        </div>

        <h1>Student Login</h1>

        <p className="subtitle">
          Student Management System
        </p>

        <form onSubmit={handleLogin}>

          {/* Email */}

          <div className="input-group">

            <span className="icon">
              <FaEnvelope />
            </span>

            <input
              type="email"
              placeholder="Edu Email ID"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

          </div>

          {/* Password */}

          <div className="input-group">

            <span className="icon">
              <FaLock />
            </span>

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <span
              className="eye-icon"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>

          </div>

          {/* Forgot Password */}

          <div className="forgot">
            <a href="#">Forgot Password?</a>
          </div>

          {/* Login Button */}

          <button
            type="submit"
            className="login-btn"
          >
            Login
          </button>

        </form>

        {/* Register Link */}

        <div className="bottom-text">
          Don't have an account?{" "}
          <Link to="/register">
            Register
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Login;