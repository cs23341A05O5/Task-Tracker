import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
// Import App.css here so our custom styles are loaded project-wide
import './App.css';

// React 18 entry mount point
const rootElement = document.getElementById('root');
const root = ReactDOM.createRoot(rootElement);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
