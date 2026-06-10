import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleLike, deletePost, addComment, deleteComment } from '../../redux/slices/postSlice';
import './PostCard.css';

function Avatar({ user, size = 36 }) {
  const src = user?.profilePic ? `${process.env.REACT_APP_API_URL}${user.profilePic}` : null;
  return src ? (
    <img src={src} alt={user?.username} className="avatar" width={size} height={size} />
  ) : (
    <div className="avatar-placeholder" style={{ width: size, height: size, fontSize: size * 0.4 + 'px' }}>
      {user?.username?.[0] || 'U'}
    </div>
  );
}

export default function PostCard({ post }) {
  const { user } = useSelector(s => s.auth);
  const dispatch = useDispatch();
  const [commentText, setCommentText] = useState('');
  const [showComments, setShowComments] = useState(false);

  const isLiked = user && post.likes.includes(user._id);
  const isOwner = user && post.user._id === user._id;

  const handleLike = () => dispatch(toggleLike(post._id));

  const handleComment = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    dispatch(addComment({ postId: post._id, text: commentText }));
    setCommentText('');
  };

  const handleDeleteComment = (commentId) => dispatch(deleteComment({ postId: post._id, commentId }));

  const timeAgo = (date) => {
    const diff = (Date.now() - new Date(date)) / 1000;
    if (diff < 60) return 'just now';
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  return (
    <div className="post-card">
      <div className="post-header">
        <Avatar user={post.user} />
        <div className="post-meta">
          <span className="post-username">{post.user.username}</span>
          <span className="post-time">{timeAgo(post.createdAt)}</span>
        </div>
        {isOwner && (
          <button className="post-delete-btn" onClick={() => dispatch(deletePost(post._id))} title="Delete post">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
              <path d="M10 11v6"/><path d="M14 11v6"/>
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
            </svg>
          </button>
        )}
      </div>

      <img src={`${process.env.REACT_APP_API_URL}${post.image}`} alt="post" className="post-image" />

      <div className="post-actions">
        <button className={`action-btn like-btn ${isLiked ? 'liked' : ''}`} onClick={handleLike}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill={isLiked ? 'var(--danger)' : 'none'} stroke={isLiked ? 'var(--danger)' : 'currentColor'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
          <span>{post.likes.length}</span>
        </button>

        <button className="action-btn" onClick={() => setShowComments(!showComments)}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
          <span>{post.comments.length}</span>
        </button>
      </div>

      {post.caption && <p className="post-caption"><strong>{post.user.username}</strong> {post.caption}</p>}

      {showComments && (
        <div className="comments-section">
          {post.comments.map(c => (
            <div key={c._id} className="comment">
              <Avatar user={c.user} size={28} />
              <div className="comment-body">
                <span className="comment-user">{c.user.username}</span>
                <span className="comment-text">{c.text}</span>
              </div>
              {(user?._id === c.user._id || isOwner) && (
                <button className="comment-delete" onClick={() => handleDeleteComment(c._id)} title="Delete comment">✕</button>
              )}
            </div>
          ))}

          <form onSubmit={handleComment} className="comment-form">
            <input
              value={commentText}
              onChange={e => setCommentText(e.target.value)}
              placeholder="Add a comment…"
              className="comment-input"
            />
            <button type="submit" className="btn-primary comment-submit" disabled={!commentText.trim()}>Post</button>
          </form>
        </div>
      )}
    </div>
  );
}
