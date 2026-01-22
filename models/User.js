// Import mongoose to create schemas and models
import mongoose from 'mongoose';

// Define the User schema with name, email, and age fields
const userSchema = new mongoose.Schema({
  // User name field - required string
  name: {
    type: String,
    required: true,
    trim: true
  },
  // User email field - required and unique
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  // User age field - optional number
  age: {
    type: Number,
    min: 0
  }
}, {
  // Add timestamps (createdAt, updatedAt) to the document
  timestamps: true
});

// Create and export the User model
export const User = mongoose.model('User', userSchema);
