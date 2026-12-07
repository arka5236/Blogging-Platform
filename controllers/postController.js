//This file handles fetching the blog feed and allowing authenticated users to publish new posts.

const Post = require('../model/Post');

// @desc    Get all published posts (Blog Feed)
// @route   GET /api/posts
exports.getPosts = async (req, res) => {
  try {
    // Fetch published posts, sort by newest first, and populate author name
    const posts = await Post.find({ status: 'published' })
      .sort({ createdAt: -1 })
      .populate('author', 'name avatar'); // Only grab the author's name and avatar, not their password!

    res.status(200).json({ success: true, count: posts.length, data: posts });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

// @desc    Create a new blog post
// @route   POST /api/posts
exports.createPost = async (req, res) => {
  try {
    // The protect middleware adds req.user. We attach that ID to the post.
    req.body.author = req.user.id;

    const post = await Post.create(req.body);

    res.status(201).json({ success: true, data: post });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};