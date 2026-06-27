import React from 'react';

const FilterBar = ({ filters, onFilterChange }) => {
  
  // Handlers for dropdown selections
  const handleStatusChange = (e) => {
    onFilterChange({ status: e.target.value });
  };

  const handlePriorityChange = (e) => {
    onFilterChange({ priority: e.target.value });
  };

  const handleSortByChange = (e) => {
    onFilterChange({ sortBy: e.target.value });
  };

  // Toggle sort order between asc and desc
  const handleOrderToggle = () => {
    const nextOrder = filters.order === 'asc' ? 'desc' : 'asc';
    onFilterChange({ order: nextOrder });
  };

  // Clear filters button reset
  const handleClearFilters = () => {
    onFilterChange({
      status: '',
      priority: '',
      search: '', // clears search too
      sortBy: 'createdAt',
      order: 'desc'
    });
  };

  return (
    <div className="filter-bar-container">
      <div className="filter-group">
        <label htmlFor="status-select">Status</label>
        <select
          id="status-select"
          value={filters.status}
          onChange={handleStatusChange}
          className="filter-select"
        >
          <option value="">All Statuses</option>
          <option value="todo">Todo</option>
          <option value="inprogress">In Progress</option>
          <option value="done">Done</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="priority-select">Priority</label>
        <select
          id="priority-select"
          value={filters.priority}
          onChange={handlePriorityChange}
          className="filter-select"
        >
          <option value="">All Priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="sort-by-select">Sort By</label>
        <select
          id="sort-by-select"
          value={filters.sortBy}
          onChange={handleSortByChange}
          className="filter-select"
        >
          <option value="createdAt">Created Date</option>
          <option value="dueDate">Due Date</option>
          <option value="priority">Priority</option>
        </select>
      </div>

      <button
        type="button"
        onClick={handleOrderToggle}
        className="sort-order-toggle-btn"
        title="Toggle sort order"
      >
        {filters.order === 'asc' ? '↑ Asc' : '↓ Desc'}
      </button>

      <button
        type="button"
        onClick={handleClearFilters}
        className="clear-filters-btn"
      >
        Clear Filters
      </button>
    </div>
  );
};

export default FilterBar;
