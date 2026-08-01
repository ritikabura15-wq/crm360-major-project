import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./../css/ForgotPassword.css";

function ForgotPassword() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {

      const response = await fetch(
        "https://crm360-major-project.onrender.com/api/users/reset-password",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: formData.email,
            password: formData.password,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert(data.message);

        navigate("/");

      } else {
        alert(data.message);
      }

    } catch (error) {
      alert("Server Error");
    }
  };

  return (
    <div className="forgot-container">

      <div className="forgot-box">

        <h1>CRM360</h1>

        <h3>Reset Password</h3>

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            name="email"
            placeholder="Enter Registered Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter New Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm New Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Reset Password
          </button>

          <p className="back-login">
            <Link to="/">
              Back to Login
            </Link>
          </p>

        </form>

      </div>

    </div>
  );
}

export default ForgotPassword;