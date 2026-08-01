import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./../css/Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const [counts, setCounts] = useState({
    customers: 0,
    leads: 0,
    tasks: 0,
    closedDeals: 0,
  });

  useEffect(() => {
    fetchCounts();
  }, []);

  const fetchCounts = async () => {
    try {
      const [customerRes, leadRes, taskRes] = await Promise.all([
        fetch("https://crm360-major-project.onrender.com/api/customers/count"),
        fetch("https://crm360-major-project.onrender.com/api/leads/count"),
        fetch("https://crm360-major-project.onrender.com/api/tasks/count"),
      ]);

      const customerData = await customerRes.json();
      const leadData = await leadRes.json();
      const taskData = await taskRes.json();

      setCounts({
        customers: customerData.totalCustomers || 0,
        leads: leadData.totalLeads || 0,
        tasks: taskData.totalTasks || 0,
        closedDeals: taskData.closedDeals || 0,
      });
    } catch (error) {
      console.log("Dashboard Error:", error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <div className="sidebar">
        <h2>CRM360</h2>

        <ul>
          <li onClick={() => navigate("/dashboard")}>
            🏠 Dashboard
          </li>

          <li onClick={() => navigate("/customers")}>
            👥 Customers
          </li>

          <li onClick={() => navigate("/leads")}>
            📞 Leads
          </li>

          <li onClick={() => navigate("/tasks")}>
            ✅ Tasks
          </li>

          {/* Only Admin Can See Users */}
          {user?.role === "Admin" && (
            <li onClick={() => navigate("/users")}>
              👥 Users
            </li>
          )}

          <li onClick={() => navigate("/profile")}>
            👤 Profile
          </li>

          <li onClick={handleLogout}>
            🚪 Logout
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="dashboard-content">

        <div className="topbar">
          <h2>
            Welcome {user?.name || "User"} 👋
          </h2>

          <p
            style={{
              color: "#2563eb",
              fontWeight: "bold",
              marginTop: "8px",
            }}
          >
            Role : {user?.role || "Sales Executive"}
          </p>
        </div>

        <div className="cards">

          <div className="card">
            <h3>Total Customers</h3>
            <h1>{counts.customers}</h1>
          </div>

          <div className="card">
            <h3>Active Leads</h3>
            <h1>{counts.leads}</h1>
          </div>

          <div className="card">
            <h3>Pending Tasks</h3>
            <h1>{counts.tasks}</h1>
          </div>

          <div className="card">
            <h3>Closed Deals</h3>
            <h1>{counts.closedDeals}</h1>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Dashboard;