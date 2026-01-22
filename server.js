// Import required packages
import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { User } from './models/User.js';

// Load environment variables from .env file
dotenv.config({ path: './config/.env' });

// Initialize Express app
const app = express();

// Middleware to parse JSON request bodies
app.use(express.json());

// Connect to MongoDB database
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log('✅ MongoDB connected successfully!');
})
.catch((err) => {
  console.error('❌ MongoDB connection error:', err);
  process.exit(1);
});

// ============================================
// GET Route: Retrieve all users from database
// ============================================
app.get('/users', async (req, res) => {
  try {
    // Use mongoose find() method to get all users
    const users = await User.find();
    
    // Return users in JSON response
    res.status(200).json({
      success: true,
      message: 'Users retrieved successfully',
      data: users
    });
  } catch (error) {
    // Handle errors
    res.status(500).json({
      success: false,
      message: 'Error retrieving users',
      error: error.message
    });
  }
});

// ============================================
// POST Route: Add a new user to database
// ============================================
app.post('/users', async (req, res) => {
  try {
    // Extract user data from request body
    const { name, email, age } = req.body;

    // Validate required fields
    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: 'Name and email are required fields'
      });
    }

    // Create a new User document using mongoose model
    const newUser = new User({
      name,
      email,
      age
    });

    // Save the new user to database
    const savedUser = await newUser.save();

    // Return the created user
    res.status(201).json({
      success: true,
      message: 'User created successfully',
      data: savedUser
    });
  } catch (error) {
    // Handle errors (e.g., duplicate email)
    res.status(500).json({
      success: false,
      message: 'Error creating user',
      error: error.message
    });
  }
});

// ============================================
// PUT Route: Edit a user by ID
// ============================================
app.put('/users/:id', async (req, res) => {
  try {
    // Extract user ID from URL parameters
    const { id } = req.params;
    
    // Extract updated data from request body
    const { name, email, age } = req.body;

    // Validate that ID is a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid user ID format'
      });
    }

    // Use mongoose findByIdAndUpdate() method to update user
    // { new: true } returns the updated document
    const updatedUser = await User.findByIdAndUpdate(
      id,
      { name, email, age },
      { new: true, runValidators: true }
    );

    // Check if user exists
    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Return the updated user
    res.status(200).json({
      success: true,
      message: 'User updated successfully',
      data: updatedUser
    });
  } catch (error) {
    // Handle errors
    res.status(500).json({
      success: false,
      message: 'Error updating user',
      error: error.message
    });
  }
});

// ============================================
// DELETE Route: Remove a user by ID
// ============================================
app.delete('/users/:id', async (req, res) => {
  try {
    // Extract user ID from URL parameters
    const { id } = req.params;

    // Validate that ID is a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid user ID format'
      });
    }

    // Use mongoose findByIdAndDelete() method to remove user from database
    const deletedUser = await User.findByIdAndDelete(id);

    // Check if user exists
    if (!deletedUser) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // Return success message with deleted user data
    res.status(200).json({
      success: true,
      message: 'User deleted successfully',
      data: deletedUser
    });
  } catch (error) {
    // Handle errors
    res.status(500).json({
      success: false,
      message: 'Error deleting user',
      error: error.message
    });
  }
});

// ============================================
// Start the server
// ============================================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
