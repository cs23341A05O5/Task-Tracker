import React, { useEffect } from 'react';

const Toast = ({ message, type = 'success', onClose }) => {
  useEffect(() => {
    if (!message) return;

    // Auto-dismiss toast after 3 seconds
    const timer = setTimeout(() => {
      onClose();
    }, 3000);

    // cleanup timer on unmount or if message changes
    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  // Render the toast styled according to type
  return (
    <div className={`toast-container toast-${type}`}>
      <div className="toast-content">
        <span className="toast-icon">
          {type === 'success' ? '✅' : '❌'}
        </span>
        <p className="toast-message">{message}</p>
      </div>
      <button className="toast-close-btn" onClick={onClose} aria-label="Close Toast">
        &times;
      </button>
    </div>
  );
};

export default Toast;
