import React, { useState, useEffect } from 'react';

const SearchBar = ({ onSearchChange, initialValue = '' }) => {
  const [inputValue, setInputValue] = useState(initialValue);

  // Sync state if initialValue changes (like when clearing filters)
  useEffect(() => {
    if (initialValue !== inputValue) {
      setInputValue(initialValue);
    }
  }, [initialValue, inputValue]);

  // Debouncing effect
  useEffect(() => {
    // Set a timeout to delay updating the search filter in parent component
    const debounceTimer = setTimeout(() => {
      onSearchChange(inputValue);
    }, 300); // 300ms debounce, as required for responsiveness!

    // Clean up the timeout if inputValue changes again before 300ms is up
    // This stops spamming the backend API requests!
    return () => {
      clearTimeout(debounceTimer);
    };
  }, [inputValue, onSearchChange]);

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  return (
    <div className="search-bar-container">
      <span className="search-icon">🔍</span>
      <input
        type="text"
        className="search-input"
        placeholder="Search tasks by title or description..."
        value={inputValue}
        onChange={handleInputChange}
      />
      {inputValue && (
        <button
          className="search-clear-btn"
          onClick={() => setInputValue('')}
          type="button"
          aria-label="Clear Search"
        >
          &times;
        </button>
      )}
    </div>
  );
};

export default SearchBar;
