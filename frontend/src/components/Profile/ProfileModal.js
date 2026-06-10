import React, { useState, useRef, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateProfile, clearError } from '../../redux/slices/authSlice';
import './ProfileModal.css';

export default function ProfileModal({ onClose }) {
  const { user, loading, error } = useSelector(s => s.auth);
  const dispatch = useDispatch();
  const fileRef = useRef();
  const [username, setUsername] = useState(user?.username || '');
  const [bio, setBio]           = useState(user?.bio || '');
  const [file, setFile]         = useState(null);
  const [preview, setPreview]   = useState(null);
  const [success, setSuccess]   = useState(false);

  useEffect(() => {
    setUsername(user?.username || '');
    setBio(user?.bio || '');
  }, [user]);

  const handleFile = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(clearError());

    const fd = new FormData();
    fd.append('username', username);
    fd.append('bio', bio);
    if (file) fd.append('profilePic', file);

    // Do NOT set Content-Type header — browser sets it automatically with boundary
    const res = await dispatch(updateProfile(fd));
    if (!res.error) {
      setSuccess(true);
      setFile(null);
      setPreview(null);
      if (fileRef.current) fileRef.current.value='';
      setTimeout(() => setSuccess(false), 2500);
    }
  };

  const avatarSrc = preview
  ? preview
  : user?.profilePic
    ? `${process.env.REACT_APP_API_URL}${user.profilePic}?t=${Date.now()}`
    : null;

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <div className="modal-header">
          <h2>Edit Profile</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="profile-form">
          <div className="avatar-upload-area">
            <button type="button" className="avatar-upload-btn" onClick={() => fileRef.current.click()}>
              {avatarSrc ? (
                <img src={avatarSrc} alt="profile" className="avatar" width={80} height={80} />
              ) : (
                <div className="avatar-placeholder" style={{ width: 80, height: 80, fontSize: '1.75rem' }}>
                  {user?.username?.[0]?.toUpperCase() || 'U'}
                </div>
              )}
              <div className="avatar-upload-overlay">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                  <circle cx="12" cy="13" r="4"/>
                </svg>
              </div>
            </button>
            <p className="upload-hint">Click to change photo</p>
            <input ref={fileRef} type="file" accept="image/*" onChange={handleFile} hidden />
          </div>

          <div className="field">
            <label>Username</label>
            <input
              value={username}
              onChange={e => setUsername(e.target.value)}
              required
              minLength={2}
            />
          </div>

          <div className="field">
            <label>Bio</label>
            <textarea
              value={bio}
              onChange={e => setBio(e.target.value)}
              placeholder="Tell something about yourself…"
              rows={3}
            />
          </div>

          {error   && <p className="error-msg">{error}</p>}
          {success && <p className="success-msg">✓ Profile updated!</p>}

          <div className="modal-actions">
            <button type="button" className="btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Saving…' : 'Save changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
