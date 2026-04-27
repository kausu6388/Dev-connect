require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const loggerMiddleware = require('./middlewares/loggerMiddleware');
const { errorHandler, notFound } = require('./middlewares/errorMiddleware');
const routes = require('./routes/index');

// Initialize Express app
const app = express();

// Connect to MongoDB
connectDB();

// CORS for frontend connection
app.use(cors());

// Built-in Middleware for body parsing
app.use(express.json());

// Custom Logger Middleware
app.use(loggerMiddleware);

// API Routes
app.use('/api', routes);

// Base route
app.get('/', (req, res) => {
  res.send('Welcome to the DevConnect API');
});

// Middleware for handling 404
app.use(notFound);

// Centralized Error Handling Middleware
app.use(errorHandler);

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
