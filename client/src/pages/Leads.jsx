import { useEffect, useState } from "react";
import "./../css/Leads.css";

function Leads() {
  const [lead, setLead] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    status: "New",
  });

  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");

  const fetchLeads = async () => {
    try {
      const response = await fetch("https://crm360-major-project.onrender.com/api/leads");
      const data = await response.json();
      setLeads(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const handleChange = (e) => {
    setLead({
      ...lead,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "https://crm360-major-project.onrender.com/api/leads",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(lead),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert(data.message);

        setLead({
          name: "",
          email: "",
          phone: "",
          company: "",
          status: "New",
        });

        fetchLeads();
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert("Server Error");
    }
  };

  const convertLead = async (id) => {
    if (!window.confirm("Convert this lead into customer?")) return;

    try {
      const response = await fetch(
        `https://crm360-major-project.onrender.com/api/leads/convert/${id}`,
        {
          method: "POST",
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        fetchLeads();
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert("Server Error");
    }
  };

  const deleteLead = async (id) => {
    if (!window.confirm("Delete this lead?")) return;

    try {
      const response = await fetch(
        `https://crm360-major-project.onrender.com/api/leads/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        fetchLeads();
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert("Server Error");
    }
  };

  const filteredLeads = leads.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.email.toLowerCase().includes(search.toLowerCase()) ||
      item.phone.includes(search)
  );

  return (
    <div className="lead-container">

      <h1>Lead Management</h1>

      <form
        className="lead-form"
        onSubmit={handleSubmit}
      >

        <input
          type="text"
          name="name"
          placeholder="Lead Name"
          value={lead.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={lead.email}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={lead.phone}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="company"
          placeholder="Company"
          value={lead.company}
          onChange={handleChange}
        />

        <select
          name="status"
          value={lead.status}
          onChange={handleChange}
        >
          <option>New</option>
          <option>Contacted</option>
          <option>Qualified</option>
          <option>Proposal Sent</option>
          <option>Won</option>
          <option>Lost</option>
        </select>

        <button
          className="add-btn"
          type="submit"
        >
          Add Lead
        </button>

      </form>

      <hr />

      <h2>Lead List</h2>

      <input
        className="search-box"
        type="text"
        placeholder="Search Lead..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      <table className="lead-table">

        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Company</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>          {filteredLeads.length > 0 ? (
            filteredLeads.map((item) => (
              <tr key={item._id}>
                <td>{item.name}</td>
                <td>{item.email}</td>
                <td>{item.phone}</td>
                <td>{item.company}</td>

                <td>
                  <span
                    className={`status ${item.status
                      .toLowerCase()
                      .replace(/\s+/g, "-")}`}
                  >
                    {item.status}
                  </span>
                </td>

                <td>

                  <button
                    className="convert-btn"
                    onClick={() => convertLead(item._id)}
                  >
                    Convert
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => deleteLead(item._id)}
                  >
                    Delete
                  </button>

                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="6"
                className="no-data"
              >
                No Leads Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Leads;