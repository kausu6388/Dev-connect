const Post = require('../models/Post');

const createPost = async (userId, title, content) => {
  const post = await Post.create({
    user: userId,
    title,
    content,
  });
  return post;
};

const getPosts = async (query) => {
  // Pagination setup
  const page = parseInt(query.page) || 1;
  const limit = parseInt(query.limit) || 10;
  const skip = (page - 1) * limit;

  // Filtering & Search
  let filter = {};
  if (query.user) {
    filter.user = query.user;
  }
  if (query.title) {
    // Case-insensitive regex search
    filter.title = { $regex: query.title, $options: 'i' };
  }

  const posts = await Post.find(filter)
    .populate('user', 'name email') // Bring in user details
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 }); // Newest first

  const total = await Post.countDocuments(filter);

  return {
    posts,
    page,
    limit,
    total,
    pages: Math.ceil(total / limit),
  };
};

const getPostById = async (id) => {
  const post = await Post.findById(id).populate('user', 'name email');
  if (!post) {
    throw new Error('Post not found');
  }
  return post;
};

const updatePost = async (id, userId, title, content) => {
  const post = await Post.findById(id);

  if (!post) {
    throw new Error('Post not found');
  }

  // Ensure only the owner can update their post
  if (post.user.toString() !== userId) {
    throw new Error('User not authorized to update this post');
  }

  post.title = title || post.title;
  post.content = content || post.content;

  const updatedPost = await post.save();
  return updatedPost;
};

const deletePost = async (id, userId) => {
  const post = await Post.findById(id);

  if (!post) {
    throw new Error('Post not found');
  }

  // Ensure only the owner can delete
  if (post.user.toString() !== userId) {
    throw new Error('User not authorized to delete this post');
  }

  await post.deleteOne();
  return { id };
};

const toggleLikePost = async (id, userId) => {
  const post = await Post.findById(id);
  if (!post) {
    throw new Error('Post not found');
  }

  const isLiked = post.likes.includes(userId);
  if (isLiked) {
    post.likes.pull(userId);
  } else {
    post.likes.push(userId);
  }

  await post.save();
  return { success: true, liked: !isLiked, likesCount: post.likes.length };
};

module.exports = {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
  toggleLikePost,
};
