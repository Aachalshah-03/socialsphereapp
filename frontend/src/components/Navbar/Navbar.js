import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../redux/slices/authSlice';
import ProfileModal from '../Profile/ProfileModal';
import './Navbar.css';

export default function Navbar() {
  const { user } = useSelector(s => s.auth);
  const dispatch = useDispatch();
  const [showProfile, setShowProfile] = useState(false);

  const avatar = user?.profilePic
    ? `${process.env.REACT_APP_API_URL}${user.profilePic}`
    : null;

  return (
    <>
      <nav className="navbar">
        <div className="navbar-inner">
          <div className="navbar-logo">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <circle cx="14" cy="14" r="14" fill="var(--accent)" />
              <path d="M8 14c0-3.314 2.686-6 6-6s6 2.686 6 6-2.686 6-6 6-6-2.686-6-6z" fill="rgba(255,255,255,0.3)"/>
              <circle cx="14" cy="14" r="3" fill="#fff"/>
            </svg>
            <span>SocialSphere</span>
          </div>

          <div className="navbar-right">
            <button
              className="avatar-btn"
              onClick={() => setShowProfile(true)}
              title="Edit profile"
            >
              {avatar ? (
                <img src={avatar} alt={user?.username} className="avatar" width={38} height={38} />
              ) : (
                <div className="avatar-placeholder" style={{ width: 38, height: 38, fontSize: '0.95rem' }}>
                  {user?.username?.[0] || 'U'}
                </div>
              )}
              <div className="avatar-ring" />
            </button>

            <span className="nav-username">{user?.username}</span>

            <button className="btn-ghost logout-btn" onClick={() => dispatch(logout())}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                <polyline points="16,17 21,12 16,7"/>
                <line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
              Logout
            </button>
          </div>
        </div>
      </nav>

      {showProfile && <ProfileModal onClose={() => setShowProfile(false)} />}
    </>
  );
}
