import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./../css/Users.css";

function Users() {
  const navigate = useNavigate();

  const currentUser = JSON.parse(localStorage.getItem("user"));

  const [users, setUsers] = useState([]);

  // ================= GET USERS =================
  const fetchUsers = async () => {
    try {
      const response = await fetch("https://crm360-major-project.onrender.com/api/users");

      const data = await response.json();

      setUsers(data);
    } catch (error) {
      console.log(error);
    }
  };

  // ================= ADMIN CHECK =================
  useEffect(() => {
    if (!currentUser || currentUser.role !== "Admin") {
      alert("Access Denied");
      navigate("/dashboard");
      return;
    }

    fetchUsers();
  }, []);

  // ================= UPDATE ROLE =================
  const updateRole = async (id, role) => {
    try {
      const response = await fetch(
        `https://crm360-major-project.onrender.com/api/users/role/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ role }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        fetchUsers();
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert("Server Error");
    }
  };

  return (
    <div className="users-container">
      <h1>User Management</h1>

      <table className="users-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Created</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user._id}>
              <td>{user.name}</td>

              <td>{user.email}</td>

              <td>
                <select
                  value={user.role}
                  onChange={(e) => {
                    const updatedUsers = users.map((u) =>
                      u._id === user._id
                        ? { ...u, role: e.target.value }
                        : u
                    );
                    setUsers(updatedUsers);
                  }}
                >
                  <option value="Admin">Admin</option>
                  <option value="Sales Manager">
                    Sales Manager
                  </option>
                  <option value="Sales Executive">
                    Sales Executive
                  </option>
                </select>
              </td>

              <td>
                {new Date(user.createdAt).toLocaleDateString()}
              </td>

              <td>
                <button
                  className="update-btn"
                  onClick={() =>
                    updateRole(user._id, user.role)
                  }
                >
                  Update
                </button>
              </td>
            </tr>
          ))}

          {users.length === 0 && (
            <tr>
              <td colSpan="5" className="no-data">
                No Users Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Users;