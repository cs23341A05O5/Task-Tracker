const Task = require('../models/Task');

// Get all tasks with search, filter, and sorting
// We use a regular function here just to mix things up from all the arrow functions
async function getAllTasks(req, res) {
  try {
    const queryObj = {};

    // 1. Filtering by status
    if (req.query.status && req.query.status !== '') {
      queryObj.status = req.query.status;
    }

    // 2. Filtering by priority
    if (req.query.priority && req.query.priority !== '') {
      queryObj.priority = req.query.priority;
    }

    // 3. Search query (regex matching on title OR description)
    if (req.query.search && req.query.search.trim() !== '') {
      const searchRegex = new RegExp(req.query.search.trim(), 'i');
      queryObj.$or = [
        { title: searchRegex },
        { description: searchRegex }
      ];
    }

    // Start building our DB query
    let query = Task.find(queryObj);

    // 4. Sorting logic
    // We default to sorting by 'createdAt' in descending order
    let sortField = 'createdAt';
    let sortOrder = -1; // -1 is DESC, 1 is ASC

    if (req.query.sortBy) {
      sortField = req.query.sortBy;
    }

    if (req.query.order) {
      sortOrder = req.query.order === 'asc' ? 1 : -1;
    }

    // Since priority is a string ('low', 'medium', 'high'), MongoDB's default sort is alphabetical.
    // We sort other fields in the database, and sort priority in memory for accuracy.
    if (sortField !== 'priority') {
      query = query.sort({ [sortField]: sortOrder });
    } else {
      // Secondary fallback sort in DB
      query = query.sort({ createdAt: -1 });
    }

    let filteredTasksList = await query;

    // Apply custom numeric sort order for priority in memory
    if (sortField === 'priority') {
      const priorityWeights = { low: 1, medium: 2, high: 3 };
      filteredTasksList.sort((a, b) => {
        const weightA = priorityWeights[a.priority] || 2;
        const weightB = priorityWeights[b.priority] || 2;
        return (weightA - weightB) * sortOrder;
      });
    }

    res.status(200).json(filteredTasksList);
  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({ message: 'Something went wrong, please try again' });
  }
}

// Create a new task
const createTask = async (req, res) => {
  try {
    const { title, description, status, priority, dueDate } = req.body;

    // Hard requirement: Validate title is not empty or missing
    if (!title || title.trim() === '') {
      return res.status(400).json({ message: 'Title is required' });
    }

    const taskDataToSend = {
      title: title.trim(),
      description: description ? description.trim() : '',
      status: status || 'todo',
      priority: priority || 'medium'
    };

    // If dueDate is provided, add it to the task object
    if (dueDate) {
      taskDataToSend.dueDate = new Date(dueDate);
    }

    const newTask = new Task(taskDataToSend);
    const savedTask = await newTask.save();
    res.status(201).json(savedTask);
  } catch (error) {
    console.error('Error creating task:', error);
    // Return Mongoose validation error message if it exists, otherwise standard message
    if (error.name === 'ValidationError') {
      const firstErrorMessage = Object.values(error.errors)[0].message;
      return res.status(400).json({ message: firstErrorMessage });
    }
    res.status(500).json({ message: 'Something went wrong, please try again' });
  }
};

// Get a single task by ID (needed for the EDIT page loading if we did it that way, or verification)
const getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    res.status(200).json(task);
  } catch (error) {
    console.error('Error getting task:', error);
    res.status(500).json({ message: 'Something went wrong, please try again' });
  }
};

// Update a task (partial update allowed)
const updateTask = async (req, res) => {
  try {
    const { title, description, status, priority, dueDate } = req.body;

    // If title was provided in the update body, make sure it isn't empty
    if (title !== undefined && title.trim() === '') {
      return res.status(400).json({ message: 'Title is required' });
    }

    // We use findByIdAndUpdate with { new: true, runValidators: true } to trigger validators and return updated document
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedTask) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.status(200).json(updatedTask);
  } catch (error) {
    console.error('Error updating task:', error);
    if (error.name === 'ValidationError') {
      const firstErrorMessage = Object.values(error.errors)[0].message;
      return res.status(400).json({ message: firstErrorMessage });
    }
    res.status(500).json({ message: 'Something went wrong, please try again' });
  }
};

// Delete a task
const deleteTask = async (req, res) => {
  try {
    const deletedTask = await Task.findByIdAndDelete(req.params.id);
    if (!deletedTask) {
      return res.status(404).json({ message: 'Task not found' });
    }
    res.status(200).json({ message: 'Task deleted successfully' });
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({ message: 'Something went wrong, please try again' });
  }
};

module.exports = {
  getAllTasks,
  createTask,
  getTaskById,
  updateTask,
  deleteTask
};
