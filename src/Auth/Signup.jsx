import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useUser } from "../stores/context/UserContext";
import "../stores/styles/Signup.css";

const Signup = () => {
  const [formMsg, setFormMsg] = useState("");
  const [errors, setErrors] = useState({});
  const [agreed, setAgreed] = useState(false); // 🆕 state for checkbox
  const { register } = useUser();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;

    const fullname = form.fullname.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const dob = form.dob.value;
    const gender = form.gender.value;
    const address = form.address.value.trim();
    const username = form.username.value.trim();
    const password = form.password.value;
    const confirmPassword = form["confirm-password"].value;
    const newErrors = {};

    // Basic field check
    if (!fullname || !email || !phone || !username || !password || !confirmPassword) {
      setFormMsg("Please fill in all required fields.");
      setErrors({});
      return;
    }

    // Validation patterns
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.com$/;
    const passwordPattern = /^[A-Za-z](?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{7,}$/;

    if (!/^\d{10}$/.test(phone)) {
      newErrors.phone = "Phone number must be 10 digits.";
    }

    if (!emailPattern.test(email)) {
      newErrors.email = "Invalid email address.";
    }

    if (!passwordPattern.test(password)) {
      newErrors.password =
        "Password must start with a letter, be at least 8 characters, and include a special character.";
    }

    if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    if (!agreed) {
      newErrors.agreed = "You must agree to the Terms and Conditions.";
    }

    // Show errors if any
    if (Object.keys(newErrors).length > 0) {
      setFormMsg("");
      setErrors(newErrors);
      return;
    }

    const newUser = {
      id: Date.now(),
      fullname,
      email,
      phone,
      dob,
      gender,
      address,
      username,
      password,
    };

    register(newUser);

    setErrors({});
    setFormMsg("Account created successfully!");
    alert("Account created successfully!");
    setTimeout(() => navigate("/Signin"), 200);
  };

  return (
    <div className="signup-wrapper">
      <div className="signup-container">
        <h1>Sign Up</h1>
        <form id="signup-form" onSubmit={handleSubmit} noValidate>
          <div>
            <label htmlFor="fullname">Full Name *</label>
            <input type="text" id="fullname" name="fullname" placeholder="Your Full Name" required />
          </div>

          <div>
            <label htmlFor="email">Email Address *</label>
            <input type="email" id="email" name="email" placeholder="you@example.com" required />
            {errors.email && <p className="error-msg">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="phone">Phone Number *</label>
            <input type="tel" id="phone" name="phone" placeholder="1122334455" required />
            {errors.phone && <p className="error-msg">{errors.phone}</p>}
          </div>

          <div>
            <label htmlFor="dob">Date of Birth</label>
            <input type="date" id="dob" name="dob" max="2005-12-31" />
          </div>

          <div>
            <label htmlFor="gender">Gender</label>
            <select id="gender" name="gender" defaultValue="">
              <option value="" disabled>Select Gender</option>
              <option value="female">Female</option>
              <option value="male">Male</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label htmlFor="address">Address</label>
            <input type="text" id="address" name="address" placeholder="Street, City, State" />
          </div>

          <div>
            <label htmlFor="username">Username *</label>
            <input type="text" id="username" name="username" placeholder="Choose a username" required />
          </div>

          <div>
            <label htmlFor="password">Password *</label>
            <input type="password" id="password" name="password" placeholder="At least 8 characters" required />
            {errors.password && <p className="error-msg">{errors.password}</p>}
          </div>

          <div>
            <label htmlFor="confirm-password">Confirm Password *</label>
            <input type="password" id="confirm-password" name="confirm-password" placeholder="Re-enter your password" required />
            {errors.confirmPassword && <p className="error-msg">{errors.confirmPassword}</p>}
          </div>

          {/* Terms checkbox */}
          <div className="checkbox-group">
            <input
              type="checkbox"
              id="terms"
              name="terms"
              checked={agreed}
              onChange={() => setAgreed((prev) => !prev)}
            />
            <label htmlFor="terms">
              I agree to the <a href="/termsandconditions" target="_blank" rel="noopener noreferrer">Terms and Conditions</a> *
            </label>
            {errors.agreed && <p className="error-msg">{errors.agreed}</p>}
          </div>

          <button type="submit" className="signup-btn">Sign Up</button>

          {formMsg && (
            <p className={`form-msg ${formMsg.includes("success") ? "success" : "error"}`}>
              {formMsg}
            </p>
          )}

          <p className="alt-option">
            Already have an account? <Link to="/Signin">Sign In</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Signup;
