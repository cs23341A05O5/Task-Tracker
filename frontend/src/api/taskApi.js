import axios from 'axios';

// Get base URL from environment or fall back to localhost port 5000
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create a configured axios instance for clean requests
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Helper function to extract a clean error message from the backend response.
// This matches the student voice where we want plain English error handling.
const handleRequestError = (error) => {
  console.error('API call error details:', error);
  
  if (error.response && error.response.data && error.response.data.message) {
    // If the server sent an explicit error message, throw that
    throw new Error(error.response.data.message);
  }
  
  // fallback error if server is dead or didn't respond with JSON
  throw new Error('Could not connect to the server. Please check if backend is running.');
};

// Fetch tasks with query parameters (search, filter, sort)
export const fetchTasks = async (params = {}) => {
  try {
    const response = await apiClient.get('/tasks', { params });
    return response.data;
  } catch (error) {
    handleRequestError(error);
  }
};

// Create a new task
export const createTask = async (taskData) => {
  try {
    const response = await apiClient.post('/tasks', taskData);
    return response.data;
  } catch (error) {
    handleRequestError(error);
  }
};

// Update an existing task (partial edit is supported)
export const updateTask = async (id, updatedData) => {
  try {
    const response = await apiClient.put(`/tasks/${id}`, updatedData);
    return response.data;
  } catch (error) {
    handleRequestError(error);
  }
};

// Delete a task by ID
export const deleteTask = async (id) => {
  try {
    const response = await apiClient.delete(`/tasks/${id}`);
    return response.data;
  } catch (error) {
    handleRequestError(error);
  }
};
