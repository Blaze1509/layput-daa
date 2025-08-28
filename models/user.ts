import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { any } from 'zod';

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, 'Username is required'],
    unique: true,
    trim: true,
    minlength: [3, 'Username must be at least 3 characters long'],
    maxlength: [20, 'Username must be less than 20 characters'],
    index: true // Add index for better performance
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    trim: true,
    lowercase: true,
    index: true // Add index for better performance
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters long']
  },
  isOAuthUser: {
    type: Boolean,
    default: false
  },
  oauthProvider: {
    type: String,
    enum: ['google', 'github', 'credentials'],
    default: 'credentials'
  },
  avatar: {
    type: String,
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  lastLogin: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true // Adds createdAt and updatedAt automatically
});

// Hash password before saving (skip for OAuth users)
UserSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  // Skip hashing for OAuth users
  if (this.password === 'oauth-user') {
    this.isOAuthUser = true;
    return next();
  }
  
  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
UserSchema.methods.comparePassword = async function(candidatePassword: string) {
  if (this.isOAuthUser) return false; // OAuth users can't use password login
  return bcrypt.compare(candidatePassword, this.password);
};

// Add compound indexes for better query performance
UserSchema.index({ email: 1, isOAuthUser: 1 });
UserSchema.index({ username: 1, oauthProvider: 1 });

export default mongoose.models.User || mongoose.model('User', UserSchema);
