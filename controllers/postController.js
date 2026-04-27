const asyncHandler = require('../utils/asyncHandler');
const postService = require('../services/postService');

// @desc    Create a new post
// @route   POST /api/posts
// @access  Private (Needs simple auth)
const createPost = asyncHandler(async (req, res) => {
  const { title, content } = req.body;
  const userId = req.user.id; // comes from authMiddleware

  if (!title || !content) {
    res.status(400);
    throw new Error('Please add a title and content');
  }

  const post = await postService.createPost(userId, title, content);
  res.status(201).json(post);
});

// @desc    Get all posts (with pagination, search, and filter)
// @route   GET /api/posts
// @access  Public
const getPosts = asyncHandler(async (req, res) => {
  // Pass query params (like ?page=1&limit=5&title=react&user=123)
  const result = await postService.getPosts(req.query);
  res.status(200).json(result);
});

// @desc    Get post by ID
// @route   GET /api/posts/:id
// @access  Public
const getPost = asyncHandler(async (req, res) => {
  const post = await postService.getPostById(req.params.id);
  res.status(200).json(post);
});

// @desc    Update post
// @route   PUT /api/posts/:id
// @access  Private
const updatePost = asyncHandler(async (req, res) => {
  const { title, content } = req.body;
  const userId = req.user.id;

  const post = await postService.updatePost(req.params.id, userId, title, content);
  res.status(200).json(post);
});

// @desc    Delete post
// @route   DELETE /api/posts/:id
// @access  Private
const deletePost = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const result = await postService.deletePost(req.params.id, userId);
  res.status(200).json({ message: 'Post deleted', id: result.id });
});

// @desc    Like or Unlike a post
// @route   POST /api/posts/:id/like
// @access  Private
const toggleLikePost = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const result = await postService.toggleLikePost(req.params.id, userId);
  res.status(200).json(result);
});

module.exports = {
  createPost,
  getPosts,
  getPost,
  updatePost,
  deletePost,
  toggleLikePost,
};
