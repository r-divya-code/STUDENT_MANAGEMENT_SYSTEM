 import React, { useState } from "react";

import { Link, useNavigate } from "react-router-dom";



import {

  FaGraduationCap,

  FaEnvelope,

  FaLock,

  FaEye,

  FaEyeSlash,

} from "react-icons/fa";



import loginImage from "../../assets/loginImage.png";



import {

  authenticateUser,

  getDashboardRoute,

  seedUsers,

} from "../../services/authService";



import "./login.css";



const Login: React.FC = () => {



  // ===============================

  // State Variables

  // ===============================



  const [email, setEmail] = useState("");



  const [password, setPassword] = useState("");



  const [showPassword, setShowPassword] =

    useState(false);



  const navigate = useNavigate();



  // ===============================

  // Login Function

  // ===============================



  const handleLogin = (

    e: React.FormEvent<HTMLFormElement>

  ) => {



    e.preventDefault();



    seedUsers();



    if (!email.trim()) {



      alert("Please enter Email.");



      return;



    }



    if (!password.trim()) {



      alert("Please enter Password.");



      return;



    }



    const user = authenticateUser(

      email,

      password

    );



    if (!user) {



      alert(

        "Invalid Email or Password."

      );



      return;



    }



    localStorage.setItem(

      "loggedInUser",

      JSON.stringify(user)

    );



    alert(

      `Login Successful!\n\nWelcome ${user.name}`

    );



    navigate(

      getDashboardRoute(user.role)

    );



  };



    return (



    <div className="login-container">



      <div className="login-card">



        {/* ================= Login Image ================= */}



        <div className="login-image-wrapper">



          <img

            src={loginImage}

            alt="Student Management System"

            className="login-image"

          />



        </div>



        {/* ================= Logo ================= */}



        <div className="logo">



          <FaGraduationCap

            size={90}

            color="#f7b731"

          />



        </div>



        {/* ================= Heading ================= */}



        <h1>



          Student Login



        </h1>



        <p className="subtitle">



          Student Management System



        </p>



        {/* ================= Login Form ================= */}



        <form onSubmit={handleLogin}>



          {/* ================= Email ================= */}



          <div className="input-group">



            <span className="icon">



              <FaEnvelope />



            </span>



            <input

              type="email"

              placeholder="Enter Email Address"

              value={email}

              onChange={(e) =>

                setEmail(e.target.value)

              }

              required

            />



          </div>



          {/* ================= Password ================= */}



          <div className="input-group">



            <span className="icon">



              <FaLock />



            </span>



            <input

              type={

                showPassword

                  ? "text"

                  : "password"

              }

              placeholder="Enter Password"

              value={password}

              onChange={(e) =>

                setPassword(e.target.value)

              }

              required

            />



            <span

              className="eye-icon"

              onClick={() =>

                setShowPassword(

                  !showPassword

                )

              }

            >



              {showPassword

                ? <FaEyeSlash />

                : <FaEye />}



            </span>



          </div>



          {/* ================= Forgot Password ================= */}



          <div className="forgot">



            <a href="#">



              Forgot Password?



            </a>



          </div>



                     {/* ================= Login Button ================= */}



          <button

            type="submit"

            className="login-btn"

          >

            Login

          </button>



        </form>



        {/* ================= Register Link ================= */}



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