const mongoose = require('mongoose');

// This is the schema for our task model. 
// Defining it here so mongoose knows what our MongoDB collection should look like.
const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'], // student note: custom message because default mongoose validation is ugly
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, 'Description cannot exceed 500 characters'],
    default: '' // default to empty string if they don't provide one
  },
  status: {
    type: String,
    enum: {
      values: ['todo', 'inprogress', 'done'],
      message: 'Status must be todo, inprogress, or done'
    },
    default: 'todo'
  },
  priority: {
    type: String,
    enum: {
      values: ['low', 'medium', 'high'],
      message: 'Priority must be low, medium, or high'
    },
    default: 'medium'
  },
  dueDate: {
    type: Date,
    required: false // optional field
  },
  createdAt: {
    type: Date,
    default: Date.now // default to current date/time when created
  }
});

// Create and export the model
const Task = mongoose.model('Task', taskSchema);
module.exports = Task;
