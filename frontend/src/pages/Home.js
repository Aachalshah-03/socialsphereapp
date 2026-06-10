import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts } from '../redux/slices/postSlice';
import CreatePost from '../components/Post/CreatePost';
import PostCard from '../components/Post/PostCard';
import './Home.css';

export default function Home() {
  const dispatch = useDispatch();
  const { posts, loading, error } = useSelector(s => s.posts);

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  return (
    <main className="home">
      <div className="feed">
        <CreatePost />

        {loading && posts.length === 0 && (
          <div className="feed-state">
            {[1,2,3].map(i => <div key={i} className="skeleton-card" />)}
          </div>
        )}

        {error && (
          <div className="error-msg" style={{ marginBottom: 16 }}>{error}</div>
        )}

        {!loading && !error && posts.length === 0 && (
          <div className="feed-empty">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
              <circle cx="8.5" cy="8.5" r="1.5"/>
              <polyline points="21 15 16 10 5 21"/>
            </svg>
            <p>No posts yet. Be the first to share!</p>
          </div>
        )}

        {posts.map(post => <PostCard key={post._id} post={post} />)}
      </div>
    </main>
  );
}
