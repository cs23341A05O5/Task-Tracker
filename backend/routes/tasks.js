const express = require('express');
const router = express.Router();
const {
  getAllTasks,
  createTask,
  getTaskById,
  updateTask,
  deleteTask
} = require('../controllers/taskController');

// All of these are mounted at '/api/tasks' in server.js
// so '/' is actually '/api/tasks' and '/:id' is '/api/tasks/:id'

// Get all tasks (with filters/sorting) and Create a new task
router.route('/')
  .get(getAllTasks)
  .post(createTask);

// Get, Update, or Delete a single task by ID
router.route('/:id')
  .get(getTaskById)
  .put(updateTask)
  .delete(deleteTask);

module.exports = router;
