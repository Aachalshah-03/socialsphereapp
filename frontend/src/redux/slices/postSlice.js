import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

export const fetchPosts = createAsyncThunk('posts/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const res = await api.get('/api/posts');
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to fetch posts');
  }
});

export const createPost = createAsyncThunk('posts/create', async (formData, { rejectWithValue }) => {
  try {
    const res = await api.post('/api/posts', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to create post');
  }
});

export const deletePost = createAsyncThunk('posts/delete', async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/api/posts/${id}`);
    return id;
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to delete post');
  }
});

export const toggleLike = createAsyncThunk('posts/like', async (id, { rejectWithValue }) => {
  try {
    const res = await api.put(`/api/posts/${id}/like`);
    return { id, likes: res.data };
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed');
  }
});

export const addComment = createAsyncThunk('posts/addComment', async ({ postId, text }, { rejectWithValue }) => {
  try {
    const res = await api.post(`/api/posts/${postId}/comments`, { text });
    return { postId, comments: res.data };
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to add comment');
  }
});

export const deleteComment = createAsyncThunk('posts/deleteComment', async ({ postId, commentId }, { rejectWithValue }) => {
  try {
    await api.delete(`/api/posts/${postId}/comments/${commentId}`);
    return { postId, commentId };
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to delete comment');
  }
});

const postSlice = createSlice({
  name: 'posts',
  initialState: { posts: [], loading: false, error: null },
  reducers: {
    clearPostError(state) { state.error = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending,      (state) => { state.loading = true; state.error = null; })
      .addCase(fetchPosts.fulfilled,    (state, { payload }) => { state.loading = false; state.posts = payload; })
      .addCase(fetchPosts.rejected,     (state, { payload }) => { state.loading = false; state.error = payload; })
      .addCase(createPost.pending,      (state) => { state.loading = true; state.error = null; })
      .addCase(createPost.fulfilled,    (state, { payload }) => { state.loading = false; state.posts.unshift(payload); })
      .addCase(createPost.rejected,     (state, { payload }) => { state.loading = false; state.error = payload; })
      .addCase(deletePost.fulfilled,    (state, { payload }) => { state.posts = state.posts.filter(p => p._id !== payload); })
      .addCase(toggleLike.fulfilled,    (state, { payload }) => {
        const post = state.posts.find(p => p._id === payload.id);
        if (post) post.likes = payload.likes;
      })
      .addCase(addComment.fulfilled,    (state, { payload }) => {
        const post = state.posts.find(p => p._id === payload.postId);
        if (post) post.comments = payload.comments;
      })
      .addCase(deleteComment.fulfilled, (state, { payload }) => {
        const post = state.posts.find(p => p._id === payload.postId);
        if (post) post.comments = post.comments.filter(c => c._id !== payload.commentId);
      });
  },
});

export const { clearPostError } = postSlice.actions;
export default postSlice.reducer;
