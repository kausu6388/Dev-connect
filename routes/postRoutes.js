const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const {
  createPost,
  getPosts,
  getPost,
  updatePost,
  deletePost,
  toggleLikePost,
} = require('../controllers/postController');


// Route: /api/posts
router.route('/')
  .post(authMiddleware, createPost) // Protected
  .get(getPosts);                   // Public

router.route('/:id')
  .get(getPost)                     // Public
  .put(authMiddleware, updatePost)  // Protected
  .delete(authMiddleware, deletePost); // Protected

// Route: /api/posts/:id/like
router.post('/:id/like', authMiddleware, toggleLikePost);

module.exports = router;
