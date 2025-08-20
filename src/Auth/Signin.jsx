import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useUser } from "../stores/context/UserContext"; // ⬅️ use context
import "../stores/styles/Signin.css";

const Signin = () => {
  const [errors, setErrors] = useState({});
  const { login } = useUser(); // ⬅️ login from context
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value.trim();
    const password = form.password.value;

    const allUsers = JSON.parse(localStorage.getItem("users")) || [];
    const user = allUsers.find((u) => u.email === email);

    const newErrors = {};

    if (!user) {
      newErrors.email = "Email not found. Please check your credentials.";
    } else if (user.password !== password) {
      newErrors.password = "Incorrect password.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Clear errors and log in
    setErrors({});
    login(user); // ⬅️ update current user in context
    navigate("/"); // redirect to homepage or dashboard
  };

  return (
    <div className="signin-wrapper">
      <div className="form-box">
        <h2>Welcome Back 👋</h2>
        <p className="subheading">Login to your account</p>

        <form id="signin-form" onSubmit={handleSubmit} noValidate>
          <div className="input-group">
            <label htmlFor="email">Email Address</label>
            <input type="email" id="email" name="email" required placeholder="you@example.com" />
            {errors.email && <span className="error-msg">{errors.email}</span>}
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" required placeholder="********" />
            {errors.password && <span className="error-msg">{errors.password}</span>}
          </div>

          <button type="submit" className="btn-signin">Sign In</button>

          <p className="alt-option">
            Don't have an account? <Link to="/Signup">Sign Up</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Signin;
