import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

export const register = createAsyncThunk('auth/register', async (data, { rejectWithValue }) => {
  try {
    const res = await api.post('/api/auth/register', data);
    localStorage.setItem('token', res.data.token);
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Registration failed');
  }
});

export const login = createAsyncThunk('auth/login', async (data, { rejectWithValue }) => {
  try {
    const res = await api.post('/api/auth/login', data);
    localStorage.setItem('token', res.data.token);
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Login failed');
  }
});

export const fetchMe = createAsyncThunk('auth/fetchMe', async (_, { rejectWithValue }) => {
  try {
    const res = await api.get('/api/users/me');
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Session expired');
  }
});

export const updateProfile = createAsyncThunk('auth/updateProfile', async (formData, { rejectWithValue }) => {
  try {
    const res = await api.put('/api/users/profile', formData);
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Update failed');
  }
});

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: localStorage.getItem('token') || null,
    loading: false,
    error: null,
  },
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
      localStorage.removeItem('token');
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(register.pending,        (state) => { state.loading = true;  state.error = null; })
      .addCase(register.fulfilled,      (state, { payload }) => { state.loading = false; state.user = payload.user; state.token = payload.token; })
      .addCase(register.rejected,       (state, { payload }) => { state.loading = false; state.error = payload; })
      .addCase(login.pending,           (state) => { state.loading = true;  state.error = null; })
      .addCase(login.fulfilled,         (state, { payload }) => { state.loading = false; state.user = payload.user; state.token = payload.token; })
      .addCase(login.rejected,          (state, { payload }) => { state.loading = false; state.error = payload; })
      .addCase(fetchMe.fulfilled,       (state, { payload }) => { state.user = payload; })
      .addCase(fetchMe.rejected,        (state) => { state.user = null; state.token = null; localStorage.removeItem('token'); })
      .addCase(updateProfile.pending,   (state) => { state.loading = true;  state.error = null; })
      .addCase(updateProfile.fulfilled, (state, { payload }) => { state.loading = false; state.user = payload; })
      .addCase(updateProfile.rejected,  (state, { payload }) => { state.loading = false; state.error = payload; });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;
