import React, { useState } from "react";
import axios from "axios";
import "./Login.css";   // using same CSS
import { useNavigate } from "react-router-dom";

const Login = () => {
const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  // Handle input change
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Handle submit
  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post(
      "http://localhost:7000/api/login",form);
    console.log(res.data);

    if (res.data.success) {
      alert(res.data.message); // Login Successfully
      localStorage.setItem("myToken",res.data.token); //storing token in local storage
      navigate("/profile"); // Redirect to profile page
    } else {
      alert(res.data.message); // User not found / Invalid password
    }

  } catch (error) {
    if (error.response && error.response.data.message) {
      alert(error.response.data.message);
    } else {
      alert("Something went wrong");
    }
  }
};


  return (
    <div className="register-container">
      <div className="register-card">
        <h2>Login</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <button type="submit">Login</button>

        </form>  

        <p className="login-text">
          Don't have an account? <span onClick={() => navigate("/register")}>Register</span>
        </p>
      </div>
    </div>
  );
};

export default Login;