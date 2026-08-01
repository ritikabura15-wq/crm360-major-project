const express = require("express");

const router = express.Router();

const Task = require("../models/Task");

router.get("/count", async (req, res) => {
  try {
    const pendingTasks = await Task.countDocuments({
      status: "Pending",
    });

    const closedDeals = await Task.countDocuments({
      status: "Completed",
    });

    res.status(200).json({
      totalTasks: pendingTasks,
      closedDeals,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
// ================= ADD TASK =================
router.post("/", async (req, res) => {
  try {
    const task = await Task.create(req.body);

    res.status(201).json({
      message: "Task Added Successfully",
      task,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// ================= GET ALL TASKS =================
router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find().sort({
      createdAt: -1,
    });

    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// ================= UPDATE TASK =================
router.put("/:id", async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!task) {
      return res.status(404).json({
        message: "Task Not Found",
      });
    }

    res.status(200).json({
      message: "Task Updated Successfully",
      task,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// ================= DELETE TASK =================
router.delete("/:id", async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: "Task Not Found",
      });
    }

    res.status(200).json({
      message: "Task Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;