const mongoose = require('mongoose');

// Mongoose connection function
const connectDB = async () => {
  try {
    // We get the MONGO_URI from the environment variables (.env file)
    const conn = await mongoose.connect(process.env.MONGO_URI);
    
    // Log the host so we know we connected to the right database instance
    console.log(`MongoDB Connected successfully to: ${conn.connection.host}`);
  } catch (error) {
    // If connection fails, log the error and exit the app (status code 1 means error)
    console.error(`Error connecting to MongoDB: ${error.message}`);
    
    // exit process with failure
    process.exit(1);
  }
};

module.exports = connectDB;
