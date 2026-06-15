import { useEffect, useState } from "react";
import API from "./services/api";
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [view, setView] = useState("all");

  async function fetchTasks() {
    const res = await API.get("/tasks");
    setTasks(res.data.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // 🔍 SEARCH
  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  // 📅 SORT
  const sortedTasks = [...filteredTasks].sort(
    (a, b) => new Date(a.due_date) - new Date(b.due_date)
  );

  const today = new Date().toISOString().split("T")[0];

  const todayTasks = sortedTasks.filter(
    (t) =>
      t.due_date &&
      new Date(t.due_date).toISOString().split("T")[0] === today
  );

  const upcomingTasks = sortedTasks.filter(
    (t) =>
      t.due_date &&
      new Date(t.due_date).toISOString().split("T")[0] > today
  );

  return (
    <div className="app-container">

      {/* Sidebar */}
      <div className="sidebar">
        <h2>Smart Task</h2>

        <button
          className={view === "today" ? "active" : ""}
          onClick={() => setView("today")}
        >
          Today
        </button>

        <button
          className={view === "upcoming" ? "active" : ""}
          onClick={() => setView("upcoming")}
        >
          Upcoming
        </button>

        <button
          className={view === "all" ? "active" : ""}
          onClick={() => setView("all")}
        >
          All Tasks
        </button>
      </div>

      {/* Main */}
      <div className="main">
        <h1>{view.toUpperCase()}</h1>

        <TaskForm fetchTasks={fetchTasks} />

        {/* SEARCH */}
        <input
          type="text"
          placeholder="Search task..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/*  CONDITIONAL RENDER */}
        {view === "today" && (
          <TaskList tasks={todayTasks} fetchTasks={fetchTasks} />
        )}

        {view === "upcoming" && (
          <TaskList tasks={upcomingTasks} fetchTasks={fetchTasks} />
        )}

        {view === "all" && (
          <TaskList tasks={sortedTasks} fetchTasks={fetchTasks} />
        )}

        {/* EMPTY STATE */}
        {sortedTasks.length === 0 && <p>No tasks yet 🚀</p>}
      </div>
    </div>
  );
}

export default App;