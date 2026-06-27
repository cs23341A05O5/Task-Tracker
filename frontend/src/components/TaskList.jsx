import React from 'react';
import TaskCard from './TaskCard';

const TaskList = ({ tasks, onEdit, onDelete }) => {
  // If no tasks exist, show a nice empty state design
  if (!tasks || tasks.length === 0) {
    return (
      <div className="task-list-empty-state">
        <svg
          className="empty-state-svg"
          width="80"
          height="80"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Clipboard SVG Outline */}
          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
          {/* Top Clipboard Clip */}
          <rect x="8" y="2" width="8" height="4" rx="1" ry="1" fill="#4f46e5" stroke="none" />
          <path d="M9 12h6" />
          <path d="M9 16h6" />
        </svg>
        <p className="empty-state-text">No tasks yet. Add your first task above!</p>
      </div>
    );
  }

  return (
    <div className="task-grid-layout">
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default TaskList;
