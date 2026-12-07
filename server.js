const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors'); // npm install cors
const dotenv = require('dotenv'); // npm install dotenv

// Load environment variables (Create a .env file for JWT_SECRET)
dotenv.config();

const app = express();

// Body parser middleware (allows us to accept JSON data in req.body)
app.use(express.json());

// Enable CORS (Allows your React frontend to communicate with this API)
app.use(cors());

// Database Connection
const connectDB = async () => {
  try {
    const conn = await mongoose.connect('mongodb://127.0.0.1:27017/blogDB');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};
connectDB();

// Mount Routes
const apiRoutes = require('./routes');
app.use('/api', apiRoutes);

// Error Handling Middleware for unhandled routes
app.use((req, res, next) => {
  res.status(404).json({ success: false, error: 'Endpoint not found' });
});

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});