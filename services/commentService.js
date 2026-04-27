const Comment = require('../models/Comment');
const Post = require('../models/Post');

const addComment = async (postId, userId, text) => {
  // Verify post exists before commenting
  const post = await Post.findById(postId);
  if (!post) {
    throw new Error('Post not found');
  }

  const comment = await Comment.create({
    post: postId,
    user: userId,
    text,
  });

  return await Comment.findById(comment._id).populate('user', 'name');
};

const getCommentsByPost = async (postId) => {
  // Verify post exists
  const post = await Post.findById(postId);
  if (!post) {
    throw new Error('Post not found');
  }

  const comments = await Comment.find({ post: postId }).populate('user', 'name');
  return comments;
};

module.exports = {
  addComment,
  getCommentsByPost,
};
