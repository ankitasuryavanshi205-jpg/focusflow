const Task = require("../models/Task");

// ADD TASK
exports.addTask = async (req, res) => {

  try {

    const newTask = new Task({
      subject: req.body.subject,
      duration: req.body.duration,
    });

    await newTask.save();

    res.status(201).json(newTask);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Error adding task",
    });

  }

};

// GET TASKS
exports.getTasks = async (req, res) => {

  try {

    const tasks = await Task.find();

    res.json(tasks);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Error fetching tasks",
    });

  }

};

// DELETE TASK
exports.deleteTask = async (req, res) => {

  try {

    await Task.findByIdAndDelete(req.params.id);

    res.json({
      message: "Task Deleted",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Delete failed",
    });

  }

};

// UPDATE TASK
exports.updateTask = async (req, res) => {

  try {

    const updatedTask =
      await Task.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

    res.json(updatedTask);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Update failed",
    });

  }

};