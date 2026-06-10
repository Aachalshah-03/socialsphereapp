import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchMe } from './redux/slices/authSlice';
import Navbar from './components/Navbar/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';

function PrivateRoute({ children }) {
  const { token } = useSelector(s => s.auth);
  return token ? children : <Navigate to="/login" replace />;
}

function GuestRoute({ children }) {
  const { token } = useSelector(s => s.auth);
  return !token ? children : <Navigate to="/" replace />;
}

export default function App() {
  const { token } = useSelector(s => s.auth);
  const dispatch = useDispatch();
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    // On every app start: if token exists, restore the user from DB
    if (token) {
      dispatch(fetchMe()).finally(() => setBooting(false));
    } else {
      setBooting(false);
    }
  }, []); // eslint-disable-line

  // Don't render anything until we know if the user session is valid
  if (booting) {
    return (
      <div style={{
        minHeight: '100vh', display: 'flex',
        alignItems: 'center', justifyContent: 'center',
        background: 'var(--bg)', color: 'var(--text-muted)',
        fontSize: '1rem', letterSpacing: '0.5px'
      }}>
        Loading…
      </div>
    );
  }

  return (
    <BrowserRouter>
      {token && <Navbar />}
      <Routes>
        <Route path="/"         element={<PrivateRoute><Home /></PrivateRoute>} />
        <Route path="/login"    element={<GuestRoute><Login /></GuestRoute>} />
        <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />
        <Route path="*"         element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
