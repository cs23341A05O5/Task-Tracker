import React, { useState, useEffect } from 'react';
import useTasks from './hooks/useTasks';
import SearchBar from './components/SearchBar';
import FilterBar from './components/FilterBar';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import Toast from './components/Toast';

const App = () => {
  // Pull all state and operations from our custom hook
  const {
    tasks,
    loading,
    error,
    filters,
    setFilters,
    addTask,
    editTask,
    removeTask
  } = useTasks();

  // Toast state to show user feedback for actions
  const [toast, setToast] = useState({ message: '', type: 'success' });
  
  // Total count of tasks (unfiltered) to show "Showing X of Y tasks"
  const [totalCount, setTotalCount] = useState(0);
  const [hasInitializedTotal, setHasInitializedTotal] = useState(false);

  // Sync total task count when filters are empty on initial load
  useEffect(() => {
    const hasActiveFilters = filters.status || filters.priority || filters.search;
    if (!hasActiveFilters && !loading && tasks && !hasInitializedTotal) {
      setTotalCount(tasks.length);
      setHasInitializedTotal(true);
    }
  }, [tasks, filters, loading, hasInitializedTotal]);

  // Helper to trigger our custom toast component
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const closeToast = () => {
    setToast({ message: '', type: 'success' });
  };

  // Handler for adding a new task from the top form
  const handleCreateTask = async (taskData) => {
    try {
      await addTask(taskData);
      showToast('Task created successfully!', 'success');
      setTotalCount((prev) => prev + 1); // increment count
    } catch (err) {
      showToast(err.message || 'Failed to create task', 'error');
      throw err; // throw back to form so it doesn't reset on failure
    }
  };

  // Handler for editing an existing task inline on the card
  const handleEditTask = async (id, updatedData) => {
    try {
      await editTask(id, updatedData);
      showToast('Task updated successfully!', 'success');
    } catch (err) {
      showToast(err.message || 'Failed to update task', 'error');
      throw err;
    }
  };

  // Handler for deleting a task
  const handleDeleteTask = async (id) => {
    try {
      await removeTask(id);
      showToast('Task deleted successfully!', 'success');
      setTotalCount((prev) => (prev > 0 ? prev - 1 : 0)); // decrement count
    } catch (err) {
      showToast(err.message || 'Failed to delete task', 'error');
    }
  };

  // Debounced search term updater
  const handleSearchChange = (searchTerm) => {
    setFilters({ search: searchTerm });
  };

  // Filters updater
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  return (
    <div className="app-wrapper">
      {/* Toast component always available for fixed floating renders */}
      <Toast
        message={toast.message}
        type={toast.type}
        onClose={closeToast}
      />

      <header className="app-header">
        <h1>📋 Task Tracker</h1>
        <p className="app-header-tagline">Manage your studies and project milestones efficiently</p>
      </header>

      {/* Search Input */}
      <SearchBar
        onSearchChange={handleSearchChange}
        initialValue={filters.search}
      />

      {/* Filter and Sort Dropdowns */}
      <FilterBar
        filters={filters}
        onFilterChange={handleFilterChange}
      />

      {/* Create Task Form (Always visible at the top) */}
      <TaskForm
        onSubmit={handleCreateTask}
        isEditing={false}
      />

      {/* Show Error Banner if API fails */}
      {error && (
        <div className="error-banner-container">
          ⚠️ Error: {error}
        </div>
      )}

      {/* Task count summary */}
      <div className="task-summary-info">
        Showing {tasks.length} of {totalCount} task{totalCount === 1 ? '' : 's'}
      </div>

      {/* Main Task List/Grid */}
      {loading && tasks.length === 0 ? (
        <div className="loading-wrapper">
          <div className="loader-spinner"></div>
        </div>
      ) : (
        <TaskList
          tasks={tasks}
          onEdit={handleEditTask}
          onDelete={handleDeleteTask}
        />
      )}
    </div>
  );
};

export default App;
