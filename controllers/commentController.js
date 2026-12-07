//This controller allows users to post comments on specific articles.


const Comment = require('../model/Comment');
const Post = require('../model/Post');

// @desc    Add a comment to a post
// @route   POST /api/posts/:postId/comments
exports.addComment = async (req, res) => {
  try {
    req.body.post = req.params.postId;
    req.body.author = req.user.id;

    // Check if the post actually exists before commenting
    const post = await Post.findById(req.params.postId);
    if (!post) {
      return res.status(404).json({ success: false, error: 'Post not found' });
    }

    const comment = await Comment.create(req.body);

    res.status(201).json({ success: true, data: comment });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};