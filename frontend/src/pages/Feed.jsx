import React, { useEffect, useState } from 'react';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import { Heart, MessageSquare } from 'lucide-react';

const PostCard = ({ post, user, toggleLike }) => {
  const [comments, setComments] = useState([]);
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState('');

  const fetchComments = async () => {
    try {
      const res = await api.get(`/comments/${post._id}`);
      setComments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleComments = () => {
    if (!showComments) {
      fetchComments();
    }
    setShowComments(!showComments);
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    try {
      const res = await api.post('/comments', {
        postId: post._id,
        text: newComment
      });
      // The API returns the new comment, we can append it immediately
      setComments([...comments, res.data]);
      setNewComment('');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="card glass-panel">
      <div className="card-header">
        <div className="user-info">
          <div className="avatar">
            {post.user?.name?.charAt(0).toUpperCase() || '?'}
          </div>
          <div>
            <div style={{ fontWeight: '600' }}>{post.user?.name || 'Unknown User'}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              {new Date(post.createdAt).toLocaleDateString()}
            </div>
          </div>
        </div>
      </div>
      
      <h3 style={{ margin: '0.5rem 0' }}>{post.title}</h3>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>{post.content}</p>
      
      <div className="flex gap-2">
        <button 
          onClick={() => toggleLike(post._id)}
          className="btn btn-ghost"
          style={{ 
            color: post.likes?.includes(user?._id) ? 'var(--error-color)' : 'var(--text-secondary)' 
          }}
        >
          <Heart size={18} fill={post.likes?.includes(user?._id) ? 'currentColor' : 'none'} /> 
          {post.likes?.length || 0}
        </button>
        <button className="btn btn-ghost" onClick={handleToggleComments}>
          <MessageSquare size={18} /> Comment {comments.length > 0 ? `(${comments.length})` : ''}
        </button>
      </div>

      {showComments && (
        <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
          {comments.length > 0 ? (
            comments.map(c => (
              <div key={c._id} style={{ marginBottom: '0.5rem', padding: '0.5rem', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '4px' }}>
                <strong style={{ fontSize: '0.9rem' }}>{c.user?.name || 'Unknown'}</strong>
                <p style={{ margin: '0.2rem 0', fontSize: '0.9rem' }}>{c.text}</p>
              </div>
            ))
          ) : (
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>No comments yet.</p>
          )}

          {user && (
            <form onSubmit={handleAddComment} style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Add a comment..."
                value={newComment}
                onChange={e => setNewComment(e.target.value)}
                style={{ flex: 1 }}
              />
              <button type="submit" className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>Post</button>
            </form>
          )}
        </div>
      )}
    </div>
  );
};

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const { user } = useAuth();

  const fetchPosts = async () => {
    try {
      const res = await api.get('/posts');
      setPosts(res.data.posts);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!title || !content) return;
    try {
      await api.post('/posts', { title, content });
      setTitle('');
      setContent('');
      fetchPosts(); // Refresh feed
    } catch (err) {
      console.error(err);
    }
  };

  const toggleLike = async (postId) => {
    try {
      await api.post(`/posts/${postId}/like`);
      fetchPosts(); // In a real app, update state optimistically
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container">
      {user && (
        <div className="card glass-panel mb-4">
          <h3>Create a Post</h3>
          <form onSubmit={handleCreatePost}>
            <div className="form-group">
              <input 
                type="text" 
                className="form-input" 
                placeholder="Post title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div className="form-group">
              <textarea 
                className="form-input" 
                rows="3" 
                placeholder="What's on your mind?"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary">Post</button>
          </form>
        </div>
      )}

      <div>
        {posts.map(post => (
          <PostCard key={post._id} post={post} user={user} toggleLike={toggleLike} />
        ))}
      </div>
    </div>
  );
};

export default Feed;
