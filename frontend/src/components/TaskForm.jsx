import React, { useState, useEffect } from 'react';

const TaskForm = ({ onSubmit, initialData = null, onCancel = null, isEditing = false }) => {
  // Setup our form state variables
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'todo',
    priority: 'medium',
    dueDate: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // When initialData changes (e.g. for edit mode), update the form inputs
  useEffect(() => {
    if (initialData) {
      // Need to convert ISO date format (from MongoDB) to YYYY-MM-DD so HTML5 date input understands it
      let formattedDate = '';
      if (initialData.dueDate) {
        formattedDate = new Date(initialData.dueDate).toISOString().split('T')[0];
      }
      
      setFormData({
        title: initialData.title || '',
        description: initialData.description || '',
        status: initialData.status || 'todo',
        priority: initialData.priority || 'medium',
        dueDate: formattedDate
      });
    }
  }, [initialData]);

  // Client-side validations
  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required!';
    } else if (formData.title.length > 100) {
      newErrors.title = 'Title cannot be more than 100 characters';
    }

    if (formData.description.length > 500) {
      newErrors.description = 'Description cannot exceed 500 characters';
    }

    setErrors(newErrors);
    // returns true if errors object is empty
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    // Clear error message when user starts typing again
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Check validation first
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    try {
      // We wait for the parent onSubmit API call to finish
      await onSubmit(formData);
      
      // If we are creating a task, reset the form. (Keep it filled if editing, although edit card is usually closed)
      if (!isEditing) {
        setFormData({
          title: '',
          description: '',
          status: 'todo',
          priority: 'medium',
          dueDate: ''
        });
      }
    } catch (err) {
      console.error('Submit error inside form component:', err);
      // Parent component will catch the error and display the toast
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={`task-form ${isEditing ? 'edit-mode' : 'create-mode'}`}>
      <h3 className="form-title">{isEditing ? '✏️ Edit Task' : '➕ Create New Task'}</h3>
      
      <div className="form-row">
        {/* Title Input */}
        <div className="form-group flex-2">
          <label htmlFor="form-title-input">Title <span className="required-star">*</span></label>
          <input
            id="form-title-input"
            type="text"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            placeholder="Enter task title..."
            className={errors.title ? 'input-error' : ''}
          />
          {errors.title && <span className="error-text-span">{errors.title}</span>}
        </div>

        {/* Due Date */}
        <div className="form-group flex-1">
          <label htmlFor="form-duedate-input">Due Date</label>
          <input
            id="form-duedate-input"
            type="date"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleInputChange}
          />
        </div>
      </div>

      {/* Description Area */}
      <div className="form-group">
        <label htmlFor="form-desc-textarea">Description</label>
        <textarea
          id="form-desc-textarea"
          name="description"
          rows="3"
          value={formData.description}
          onChange={handleInputChange}
          placeholder="Describe your task..."
          className={errors.description ? 'input-error' : ''}
        />
        {errors.description && <span className="error-text-span">{errors.description}</span>}
      </div>

      <div className="form-row">
        {/* Status Dropdown */}
        <div className="form-group flex-1">
          <label htmlFor="form-status-select">Status</label>
          <select
            id="form-status-select"
            name="status"
            value={formData.status}
            onChange={handleInputChange}
          >
            <option value="todo">Todo</option>
            <option value="inprogress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>

        {/* Priority Dropdown */}
        <div className="form-group flex-1">
          <label htmlFor="form-priority-select">Priority</label>
          <select
            id="form-priority-select"
            name="priority"
            value={formData.priority}
            onChange={handleInputChange}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      <div className="form-actions-row">
        {isEditing && onCancel && (
          <button
            type="button"
            className="btn-cancel"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </button>
        )}
        
        <button
          type="submit"
          className="btn-submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <span className="spinner-btn-content">
              <span className="mini-spinner"></span> Saving...
            </span>
          ) : (
            isEditing ? 'Save Changes' : 'Add Task'
          )}
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
