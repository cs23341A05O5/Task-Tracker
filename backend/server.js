require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const taskRoutes = require('./routes/tasks');

// Connect to MongoDB database
connectDB();

const app = express();

// Middlewares
// CORS allows our React frontend (running on a different port like 3000) to communicate with this API
app.use(cors());

// Body parser to read JSON data from incoming requests
app.use(express.json());

// Root health check route (required to verify if backend is online)
app.get('/', (req, res) => {
  res.json({ message: "Task Tracker API is running" });
});

// Mount our task routes
app.use('/api/tasks', taskRoutes);

// Define PORT from env or fall back to 5000
const PORT = process.env.PORT || 5000;

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Try accessing http://localhost:${PORT}/ in your browser to check`);
});
