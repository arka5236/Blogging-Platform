const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 50
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please fill a valid email address']
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
    select: false // Never return password in queries by default
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  avatar: {
    type: String, // URL to an image hosted on AWS S3 or Cloudinary
    default: 'default_avatar.png'
  }
}, { timestamps: true }); // Automatically adds createdAt and updatedAt

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Encrypt password using bcrypt before saving
UserSchema.pre('save', async function(next) {
  // If password isn't modified, skip hashing (e.g., during a profile update)
  if (!this.isModified('password')) {
    next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Match user entered password to hashed password in database
UserSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Sign JWT and return
UserSchema.methods.getSignedJwtToken = function() {
  // Secret should be stored in a .env file in production
  return jwt.sign({ id: this._id }, process.env.JWT_SECRET || 'fallback_secret', {
    expiresIn: '30d'
  });
};

module.exports = mongoose.model('User', UserSchema);