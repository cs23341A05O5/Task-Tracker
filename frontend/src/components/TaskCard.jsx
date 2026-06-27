import React, { useState } from 'react';
import TaskForm from './TaskForm';

const TaskCard = ({ task, onEdit, onDelete }) => {
  const [isEditingCard, setIsEditingCard] = useState(false);

  // Helper to truncate description text to 80 chars
  const truncateText = (text, limit = 80) => {
    if (!text) return '';
    return text.length > limit ? text.slice(0, limit) + '...' : text;
  };

  // Helper to check if task is past its due date (and not done yet)
  const checkIsOverdue = () => {
    if (!task.dueDate || task.status === 'done') {
      return false;
    }
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Reset time to match date-only comparison
    
    const taskDue = new Date(task.dueDate);
    taskDue.setHours(0, 0, 0, 0);
    
    return taskDue < today;
  };

  // Format the date nicely for rendering
  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const handleEditSubmit = async (formData) => {
    // Call the parent edit handler and if successful, close the edit form
    await onEdit(task._id, formData);
    setIsEditingCard(false);
  };

  const handleDeleteClick = () => {
    // Prompt confirmation dialog before deleting (required by user specifications)
    const confirmed = window.confirm(`Are you sure you want to delete "${task.title}"?`);
    if (confirmed) {
      onDelete(task._id);
    }
  };

  // If the user clicks Edit, render the form inline inside this card spot!
  if (isEditingCard) {
    return (
      <div className="task-card edit-active-card">
        <TaskForm
          initialData={task}
          onSubmit={handleEditSubmit}
          onCancel={() => setIsEditingCard(false)}
          isEditing={true}
        />
      </div>
    );
  }

  const overdue = checkIsOverdue();

  return (
    <div className="task-card">
      <div className="task-card-header">
        <h4 className="task-card-title">{task.title}</h4>
        <div className="task-card-badges">
          {/* Status Badge */}
          <span className={`badge badge-status status-${task.status}`}>
            {task.status === 'inprogress' ? 'in progress' : task.status}
          </span>
          
          {/* Priority Badge */}
          <span className={`badge badge-priority priority-${task.priority}`}>
            {task.priority}
          </span>
        </div>
      </div>

      <p className="task-card-description">
        {truncateText(task.description)}
      </p>

      <div className="task-card-footer">
        <div className="due-date-section">
          {task.dueDate ? (
            <p className={`due-date-text ${overdue ? 'overdue-alert' : ''}`}>
              📅 {overdue ? 'Overdue: ' : 'Due: '} {formatDate(task.dueDate)}
            </p>
          ) : (
            <span className="no-due-date-text">No due date</span>
          )}
        </div>

        <div className="task-card-actions">
          <button
            onClick={() => setIsEditingCard(true)}
            className="action-btn edit-btn"
            title="Edit Task"
          >
            ✏️ Edit
          </button>
          <button
            onClick={handleDeleteClick}
            className="action-btn delete-btn"
            title="Delete Task"
          >
            🗑️ Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
