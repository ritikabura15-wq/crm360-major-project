import { useEffect, useState } from "react";
import "./../css/Customers.css";

function Customers() {
  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    address: "",
  });

  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");

  const [editId, setEditId] = useState(null);

  // ================= FETCH CUSTOMERS =================

  const fetchCustomers = async () => {
    try {
      const response = await fetch("https://crm360-major-project.onrender.com/api/customers");
      const data = await response.json();
      setCustomers(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  // ================= HANDLE CHANGE =================

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value,
    });
  };

  // ================= ADD / UPDATE CUSTOMER =================

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let response;

      if (editId) {
        response = await fetch(
          `https://crm360-major-project.onrender.com/api/customers/${editId}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(customer),
          }
        );
      } else {
        response = await fetch(
          "https://crm360-major-project.onrender.com/api/customers",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(customer),
          }
        );
      }

      const data = await response.json();

      if (response.ok) {
        alert(data.message);

        setCustomer({
          name: "",
          email: "",
          phone: "",
          company: "",
          address: "",
        });

        setEditId(null);

        fetchCustomers();
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert("Server Error");
    }
  };

  // ================= EDIT CUSTOMER =================

  const editCustomer = (item) => {
    setCustomer({
      name: item.name,
      email: item.email,
      phone: item.phone,
      company: item.company,
      address: item.address,
    });

    setEditId(item._id);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ================= DELETE CUSTOMER =================

  const deleteCustomer = async (id) => {
    if (!window.confirm("Delete this customer?")) return;

    try {
      const response = await fetch(
        `https://crm360-major-project.onrender.com/api/customers/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        fetchCustomers();
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert("Server Error");
    }
  };

  // ================= SEARCH =================

  const filteredCustomers = customers.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.email.toLowerCase().includes(search.toLowerCase()) ||
      item.phone.includes(search)
  );

  return (
    <div className="customer-container">

      <h1>Customer Management</h1>

      <form className="customer-form" onSubmit={handleSubmit}>        <input
          type="text"
          name="name"
          placeholder="Customer Name"
          value={customer.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={customer.email}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={customer.phone}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="company"
          placeholder="Company"
          value={customer.company}
          onChange={handleChange}
        />

        <textarea
          name="address"
          placeholder="Address"
          value={customer.address}
          onChange={handleChange}
        />

        <button className="add-btn" type="submit">
          {editId ? "Update Customer" : "Add Customer"}
        </button>

        {editId && (
          <button
            type="button"
            className="delete-btn"
            onClick={() => {
              setEditId(null);

              setCustomer({
                name: "",
                email: "",
                phone: "",
                company: "",
                address: "",
              });
            }}
          >
            Cancel
          </button>
        )}

      </form>

      <hr />

      <h2>Customer List</h2>

      <input
        className="search-box"
        type="text"
        placeholder="Search Customer..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table className="customer-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Company</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredCustomers.length > 0 ? (
            filteredCustomers.map((item) => (
              <tr key={item._id}>
                <td>{item.name}</td>
                <td>{item.email}</td>
                <td>{item.phone}</td>
                <td>{item.company}</td>

                <td>
                  <button
                    className="status-btn"
                    onClick={() => editCustomer(item)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => deleteCustomer(item._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="no-data">
                No Customers Found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Customers;