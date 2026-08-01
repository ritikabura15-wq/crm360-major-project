import { useEffect, useState } from "react";
import "./../css/Tasks.css";

function Tasks() {
  const [task, setTask] = useState({
    title: "",
    description: "",
    assignedTo: "",
    dueDate: "",
    status: "Pending",
  });

  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");

  const fetchTasks = async () => {
    try {
      const response = await fetch("https://crm360-major-project.onrender.com/api/tasks");
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleChange = (e) => {
    setTask({
      ...task,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("https://crm360-major-project.onrender.com/api/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(task),
      });

      const data = await response.json();

      if (response.ok) {
        alert(data.message);

        setTask({
          title: "",
          description: "",
          assignedTo: "",
          dueDate: "",
          status: "Pending",
        });

        fetchTasks();
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert("Server Error");
    }
  };

  const updateStatus = async (id, currentStatus) => {
    const newStatus =
      currentStatus === "Pending" ? "Completed" : "Pending";

    try {
      const response = await fetch(
        `https://crm360-major-project.onrender.com/api/tasks/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status: newStatus,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        fetchTasks();
      }
    } catch (error) {
      alert("Server Error");
    }
  };

  const deleteTask = async (id) => {
    if (!window.confirm("Delete this task?")) return;

    try {
      const response = await fetch(
        `https://crm360-major-project.onrender.com/api/tasks/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        fetchTasks();
      }
    } catch (error) {
      alert("Server Error");
    }
  };

  const filteredTasks = tasks.filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.assignedTo.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="task-container">

      <h1>Task Management</h1>

      <form className="task-form" onSubmit={handleSubmit}>

        <input
          type="text"
          name="title"
          placeholder="Task Title"
          value={task.title}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="assignedTo"
          placeholder="Assigned To"
          value={task.assignedTo}
          onChange={handleChange}
        />

        <input
          type="date"
          name="dueDate"
          value={task.dueDate}
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Task Description"
          value={task.description}
          onChange={handleChange}
        />

        <button className="add-btn" type="submit">
          Add Task
        </button>

      </form>

      <hr />

      <h2>Task List</h2>

      <input
        className="search-box"
        type="text"
        placeholder="Search Task..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table className="task-table">

        <thead>

          <tr>
            <th>Title</th>
            <th>Assigned To</th>
            <th>Status</th>
            <th>Due Date</th>
            <th>Action</th>
          </tr>

        </thead>

        <tbody>          {filteredTasks.length > 0 ? (
            filteredTasks.map((item) => (
              <tr key={item._id}>
                <td>{item.title}</td>
                <td>{item.assignedTo}</td>

                <td>
                  <span
                    className={`status ${item.status.toLowerCase()}`}
                  >
                    {item.status}
                  </span>
                </td>

                <td>
                  {item.dueDate
                    ? new Date(item.dueDate).toLocaleDateString()
                    : "-"}
                </td>

                <td>
                  <button
                    className="status-btn"
                    onClick={() =>
                      updateStatus(item._id, item.status)
                    }
                  >
                    {item.status === "Pending"
                      ? "Complete"
                      : "Pending"}
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => deleteTask(item._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="no-data">
                No Tasks Found
              </td>
            </tr>
          )}

        </tbody>

      </table>

    </div>
  );
}

export default Tasks;