const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const { addComment, getComments } = require('../controllers/commentController');

// Route: POST /api/comments
router.route('/')
  .post(authMiddleware, addComment); // Protected

// Route: GET /api/comments/:postId
router.route('/:postId')
  .get(getComments);                // Public

module.exports = router;
