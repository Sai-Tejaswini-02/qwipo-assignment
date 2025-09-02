const express = require('express');
const cors = require('cors');
const customerRoutes = require('./src/routes/customerRouter');
const errorHandler = require('./src/middleware/errorHandler');

// Initialize express app
const app = express();

// Middleware
app.use(cors()); // Enable Cross-Origin Resource Sharing
app.use(express.json()); // To parse JSON bodies
app.use(express.urlencoded({ extended: true })); // To parse URL-encoded bodies

// API Routes
app.use('/api', customerRoutes);

// Health check route
app.get('/', (req, res) => {
  res.send('Customer CRUD API is running...');
});

// Centralized Error Handler
app.use(errorHandler);

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});