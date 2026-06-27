// This hook handles all the task-related stuff so App.js doesn't get too messy
// It stores all tasks, loading states, filters, and has functions to talk to taskApi.js

import { useState, useEffect, useCallback } from 'react';
import * as taskApi from '../api/taskApi';

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Custom filter state as requested by the requirements
  const [filters, setFiltersState] = useState({
    status: '',
    priority: '',
    search: '',
    sortBy: 'createdAt',
    order: 'desc'
  });

  // Wrapper for setFilters so it matches the expected signature
  const setFilters = (newFilters) => {
    setFiltersState((prev) => {
      // not sure if this is the best way but merging states like this works great
      return { ...prev, ...newFilters };
    });
  };

  // loadTasks calls fetchTasks with current filters
  // useCallback is used to avoid recreations unless filters change
  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await taskApi.fetchTasks(filters);
      setTasks(data);
    } catch (err) {
      setError(err.message || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  // Load tasks whenever the filters object changes
  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  // Add task function
  const addTask = async (taskData) => {
    setLoading(true);
    try {
      const newTask = await taskApi.createTask(taskData);
      // We could manually append the task, but reloading ensures sorting/filtering is correct
      await loadTasks();
      return newTask; // Return to component so it can trigger success toast
    } catch (err) {
      throw err; // throw up to components/App.js for error toast
    } finally {
      setLoading(false);
    }
  };

  // Edit task function (partial update)
  const editTask = async (id, updatedData) => {
    setLoading(true);
    try {
      const updated = await taskApi.updateTask(id, updatedData);
      await loadTasks();
      return updated;
    } catch (err) {
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Remove task function
  const removeTask = async (id) => {
    setLoading(true);
    try {
      await taskApi.deleteTask(id);
      await loadTasks();
    } catch (err) {
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Return all state and functions
  return {
    tasks,
    loading,
    error,
    filters,
    setFilters,
    loadTasks,
    addTask,
    editTask,
    removeTask
  };
};

export default useTasks;
