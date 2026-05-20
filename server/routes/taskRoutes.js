const express = require("express");

const router = express.Router();

const {
  addTask,
  getTasks,
  deleteTask,
  updateTask,
} = require("../controllers/taskController");

// ADD TASK
router.post("/add", addTask);

// GET TASKS
router.get("/", getTasks);

// DELETE TASK
router.delete("/:id", deleteTask);

// UPDATE TASK
router.put("/:id", updateTask);

module.exports = router;