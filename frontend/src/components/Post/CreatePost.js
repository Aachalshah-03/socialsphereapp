import React, { useState, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { createPost } from '../../redux/slices/postSlice';
import './CreatePost.css';

export default function CreatePost() {
  const { user } = useSelector(s => s.auth);
  const { loading } = useSelector(s => s.posts);
  const dispatch = useDispatch();
  const fileRef = useRef();
  const [caption, setCaption] = useState('');
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState('');

  const handleFile = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setError('');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    if (f && f.type.startsWith('image/')) {
      setFile(f);
      setPreview(URL.createObjectURL(f));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) { setError('Please select an image.'); return; }
    const fd = new FormData();
    fd.append('image', file);
    fd.append('caption', caption);
    const res = await dispatch(createPost(fd));
    if (!res.error) {
      setCaption(''); setFile(null); setPreview(null);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const avatar = user?.profilePic ? `${process.env.REACT_APP_API_URL}${user.profilePic}` : null;

  return (
    <div className="create-post">
      <div className="create-post-header">
        {avatar ? (
          <img src={avatar} alt={user?.username} className="avatar" width={40} height={40} />
        ) : (
          <div className="avatar-placeholder" style={{ width: 40, height: 40, fontSize: '1rem' }}>
            {user?.username?.[0] || 'U'}
          </div>
        )}
        <span className="create-post-label">Share a moment, <strong>{user?.username}</strong></span>
      </div>

      <form onSubmit={handleSubmit} className="create-post-form">
        <div
          className={`drop-zone ${preview ? 'has-preview' : ''}`}
          onDragOver={e => e.preventDefault()}
          onDrop={handleDrop}
          onClick={() => !preview && fileRef.current.click()}
        >
          {preview ? (
            <div className="preview-wrap">
              <img src={preview} alt="preview" className="post-preview" />
              <button type="button" className="remove-preview" onClick={e => { e.stopPropagation(); setFile(null); setPreview(null); }}>
                ✕ Remove
              </button>
            </div>
          ) : (
            <div className="drop-hint">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                <circle cx="8.5" cy="8.5" r="1.5"/>
                <polyline points="21 15 16 10 5 21"/>
              </svg>
              <p>Drag & drop or <span>browse</span></p>
              <p className="drop-sub">JPEG, PNG, GIF, WebP — max 5MB</p>
            </div>
          )}
        </div>
        <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} hidden />

        <textarea
          className="caption-input"
          placeholder="Write a caption…"
          value={caption}
          onChange={e => setCaption(e.target.value)}
          rows={2}
        />

        {error && <p className="error-msg">{error}</p>}

        <button type="submit" className="btn-primary post-submit-btn" disabled={loading || !file}>
          {loading ? 'Posting…' : 'Post'}
        </button>
      </form>
    </div>
  );
}
