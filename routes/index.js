

const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

// Import Controllers
const { register, login } = require('../controllers/authController');
const { getPosts, createPost } = require('../controllers/postController');
const { addComment } = require('../controllers/commentController');

// --- Auth Routes ---
router.post('/auth/register', register);
router.post('/auth/login', login);

// --- Post Routes ---
router.route('/posts')
  .get(getPosts)             // Public: Anyone can view the feed
  .post(protect, createPost); // Protected: Must be logged in to post

// --- Comment Routes ---
router.post('/posts/:postId/comments', protect, addComment); // Protected

module.exports = router;