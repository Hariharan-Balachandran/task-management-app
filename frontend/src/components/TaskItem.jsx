import { useState } from "react";
import API from "../services/api";

function TaskItem({ task, fetchTasks }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(task.title || "");


  const today = new Date().toISOString().split("T")[0]; //Gets today's date in YYYY-MM-DD format

  const isDueToday = task.due_date === today; // If task date matches today → show reminder
  const isOverdue = task.due_date && task.due_date < today; // If task date is past → mark overdue

async function handleToggle() {
  const newStatus =
    task.status === "completed" ? "pending" : "completed";

  await API.put(`/tasks/${task.id}`, {
    title: task.title,
    status: newStatus,
    due_date: task.due_date || null
  });

  // popup message
  if (newStatus === "completed") {
    alert("Task marked as completed ✅");
  } else {
    alert("Task marked as pending ⏳");
  }

  fetchTasks();
};

async function handleEdit (){
    setNewTitle(task.title || "");
    setIsEditing(true);
  };

async function handleSave () {
    if (!newTitle.trim()) return;

    try {
      await API.put(`/tasks/${task.id}`, {
        title: newTitle,
        status: task.status,
        due_date: task.due_date || null
      });

      setIsEditing(false);
      fetchTasks();
    } catch (err) {
      console.log("Update failed", err);
    }
  };

async function handleDelete () {
    await API.delete(`/tasks/${task.id}`);
    fetchTasks();
  };

  return (
    <div className="task-card">

      {/* LEFT SIDE */}
      <div className="task-left">
        <input
          type="checkbox"
          checked={task.status === "completed"}
          onChange={handleToggle}
        />

        {isEditing ? (
          <input
            className="edit-input"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
        ) : (
          <span className={task.status === "completed" ? "completed" : ""}>
            {task.title}
          </span>
        )}

        {/*  REMINDER */}
        {isDueToday && <small className="today">⏰ Due Today</small>}
        {isOverdue && <small className="overdue">⚠️ Overdue</small>}
      </div>

      {/* RIGHT SIDE */}
      <div className="task-actions">
        {isEditing ? (
          <button onClick={handleSave}>Save</button>
        ) : (
          <button onClick={handleEdit}>Edit</button>
        )}

        <button onClick={handleDelete}>Delete</button>
      </div>

    </div>
  );
}

export default TaskItem;