const express = require("express");
const router = express.Router();
const db = require("../config/db");


// CREATE TASK
router.post("/tasks", (req, res) => {
  const { title, status, due_date } = req.body; // get the data from the client

  // Validation
  if (!title || title.trim() === "") {



    
    return res.status(400).json({
      success: false,
      message: "Title is required"
    });
  }

  const sql = "INSERT INTO tasks (title, status, due_date) VALUES (?, ?, ?)";

  db.query(sql, [title, status || "pending", due_date], (err, result) => {
    if (err) {
      console.log("Error", err);
      return res.status(500).json({
        success: false,
        message: "Internal Server Error"
      });
    }

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: {
        id: result.insertId,
        title,
        status: status || "pending",
        due_date
      }
    });
  });
});


// GET ALL TASKS
router.get("/tasks", (req, res) => {
  db.query("SELECT * FROM tasks", (err, result) => {
    if (err) {
      console.log("Error", err);
      return res.status(500).json({
        success: false,
        message: "Internal Server Error"
      });
    }

    res.json({
      success: true,
      count: result.length,
      data: result
    });
  });
});


// UPDATE TASK
router.put("/tasks/:id", (req, res) => {
  const { id } = req.params;
  let { title, status, due_date } = req.body;

  // Validation
  if (!title || title.trim() === "") {
    return res.status(400).json({
      success: false,
      message: "Title is required"
    });
  }

  // Ensure valid status (ENUM safe)
  status = status === "completed" ? "completed" : "pending";

  // Convert ISO date → MySQL DATE format
  // Example: 2026-04-13 T18:30:00.000Z → 2026-04-13
  due_date = due_date ? due_date.split("T")[0] : null;

  const sql = "UPDATE tasks SET title=?, status=?, due_date=? WHERE id=?";

  db.query(sql, [title, status, due_date, id], (err, result) => {
    if (err) {
      console.log("REAL ERROR:", err);
      return res.status(500).json({
        success: false,
        message: "Internal Server Error"
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    res.json({
      success: true,
      message: "Task updated successfully"
    });
  });
});


// DELETE TASK
router.delete("/tasks/:id", (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM tasks WHERE id=?", [id], (err, result) => {
    if (err) {
      console.log("Error", err);
      return res.status(500).json({
        success: false,
        message: "Internal Server Error"
      });
    }

    // Edge case
    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    res.json({
      success: true,
      message: "Task deleted successfully"
    });
  });
});


module.exports = router;