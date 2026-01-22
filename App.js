import { useEffect, useState } from "react";

/* ---------- Task Form ---------- */
function TaskForm({ addTask }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Work");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    addTask({
      id: Date.now(),
      title,
      category,
      completed: false,
    });

    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", gap: "8px" }}>
      <input
        placeholder="Enter task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option>Work</option>
        <option>Personal</option>
        <option>Urgent</option>
      </select>
      <button>Add</button>
    </form>
  );
}

/* ---------- Search Bar ---------- */
function SearchBar({ setSearch }) {
  return (
    <input
      placeholder="Search tasks..."
      onChange={(e) => setSearch(e.target.value)}
      style={{ width: "100%", marginTop: "10px" }}
    />
  );
}

/* ---------- Filter Bar ---------- */
function FilterBar({ setFilter }) {
  return (
    <div style={{ marginTop: "10px" }}>
      {["All", "Active", "Completed"].map((f) => (
        <button key={f} onClick={() => setFilter(f)} style={{ marginRight: "5px" }}>
          {f}
        </button>
      ))}
    </div>
  );
}

/* ---------- Task Item ---------- */
function TaskItem({ task, toggleTask, deleteTask, editTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(task.title);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        border: "1px solid #ccc",
        padding: "6px",
        marginTop: "6px",
      }}
    >
      {isEditing ? (
        <input
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          onBlur={() => {
            if (newTitle.trim()) {
              editTask(task.id, newTitle);
            }
            setIsEditing(false);
          }}
        />
      ) : (
        <span
          onClick={() => toggleTask(task.id)}
          style={{
            cursor: "pointer",
            textDecoration: task.completed ? "line-through" : "none",
          }}
        >
          {task.title} ({task.category})
        </span>
      )}

      <div>
        <button onClick={() => setIsEditing(true)}>Edit</button>
        <button onClick={() => deleteTask(task.id)}>Delete</button>
      </div>
    </div>
  );
}

/* ---------- Task List ---------- */
function TaskList({ tasks, toggleTask, deleteTask, editTask }) {
  if (tasks.length === 0) {
    return <p style={{ marginTop: "10px" }}>No tasks found</p>;
  }

  return (
    <div>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
          editTask={editTask}
        />
      ))}
    </div>
  );
}

/* ---------- MAIN APP ---------- */
export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  // Load from localStorage
  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (storedTasks) setTasks(storedTasks);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => setTasks([...tasks, task]);

  const deleteTask = (id) =>
    setTasks(tasks.filter((task) => task.id !== id));

  const toggleTask = (id) =>
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );

  const editTask = (id, newTitle) =>
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, title: newTitle } : task
      )
    );

  const filteredTasks = tasks
    .filter((task) => {
      if (filter === "Active") return !task.completed;
      if (filter === "Completed") return task.completed;
      return true;
    })
    .filter((task) =>
      task.title.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div style={{ maxWidth: "500px", margin: "auto", padding: "20px" }}>
      <h2>Smart Task Manager</h2>
      <TaskForm addTask={addTask} />
      <SearchBar setSearch={setSearch} />
      <FilterBar setFilter={setFilter} />
      <TaskList
        tasks={filteredTasks}
        toggleTask={toggleTask}
        deleteTask={deleteTask}
        editTask={editTask}
      />
    </div>
  );
}
