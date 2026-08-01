import { useState } from "react";
import "./../css/Profile.css";

function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [profile] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });

  const [password, setPassword] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setPassword({
      ...password,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password.newPassword !== password.confirmPassword) {
      alert("New Password and Confirm Password do not match!");
      return;
    }

    alert(
      "Change Password feature will be connected with backend in the next update."
    );

    setPassword({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h1>My Profile</h1>

        <div className="profile-info">
          <label>Name</label>
          <input type="text" value={profile.name} readOnly />

          <label>Email</label>
          <input type="email" value={profile.email} readOnly />
        </div>

        <hr />

        <h2>Change Password</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="password"
            name="currentPassword"
            placeholder="Current Password"
            value={password.currentPassword}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="newPassword"
            placeholder="New Password"
            value={password.newPassword}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={password.confirmPassword}
            onChange={handleChange}
            required
          />

          <button type="submit">
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
}

export default Profile;