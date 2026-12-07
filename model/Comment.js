const mongoose = require('mongoose');

const CommentSchema = new mongoose.Schema({
  text: {
    type: String,
    required: [true, 'Comment text is required'],
    maxlength: 1000 // Prevent massive spam walls
  },
  post: {
    type: mongoose.Schema.ObjectId,
    ref: 'Post',
    required: true,
    index: true // Crucial: You will frequently query "Find all comments where post = X"
  },
  author: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Comment', CommentSchema);