const asyncHandler = require('../utils/asyncHandler');
const commentService = require('../services/commentService');

// @desc    Add a comment to a post
// @route   POST /api/posts/:postId/comments
// @access  Private
const addComment = asyncHandler(async (req, res) => {
  const { text, postId } = req.body;
  const userId = req.user.id; // From auth middleware

  if (!text || !postId) {
    res.status(400);
    throw new Error('Please add a comment text and postId');
  }

  const comment = await commentService.addComment(postId, userId, text);
  res.status(201).json(comment);
});

// @desc    Get comments of a post
// @route   GET /api/posts/:postId/comments
// @access  Public
const getComments = asyncHandler(async (req, res) => {
  const comments = await commentService.getCommentsByPost(req.params.postId);
  res.status(200).json(comments);
});

module.exports = {
  addComment,
  getComments,
};
