import { useState } from "react";
import API from "../services/api";

function TaskForm({ fetchTasks }) {
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");

 async function handleSubmit (e) {
    e.preventDefault(); // 

    await API.post("/tasks", {
      title,
      due_date: dueDate
    });
    
    //clear form after submit
    setTitle("");
    setDueDate("");
    fetchTasks(); // to fetch latest data 
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      <button>Add</button>
    </form>
  );
}

export default TaskForm;