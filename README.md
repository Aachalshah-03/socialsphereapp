# Pulse — MERN Social Media App

A full-stack social media application built with MongoDB, Express, React, Node.js, and Redux Toolkit.

## Features

- **Auth** — Register & login with JWT authentication
- **Navbar** — Logo, profile picture (circle), username, logout
- **Edit Profile** — Click profile pic to open modal, update username, bio, and photo
- **Create Post** — Drag-and-drop or browse image, add caption, post to feed
- **Post Feed** — Chronological feed of all posts
- **Post Card** — Author avatar + name, image, like button (toggle), comment count
- **Like / Unlike** — Real-time like toggle with count
- **Comments** — Add & delete comments; post owners can delete any comment
- **Delete Post** — Post owner can delete their own posts

---

## Getting Started

### Prerequisites
- Node.js 16+
- MongoDB running locally (or a MongoDB Atlas connection string)

---

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file (already included with defaults):
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/socialapp
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
```

Start the backend:
```bash
npm run dev    # with nodemon (auto-restart)
# or
npm start      # production
```

The API will run on **http://localhost:5000**

---

### 2. Frontend Setup

```bash
cd frontend
npm install
npm start
```

The React app will run on **http://localhost:3000** and proxy API calls to port 5000.

---

## Project Structure

```
socialapp/
├── backend/
│   ├── models/
│   │   ├── User.js          # User schema (username, email, password, bio, profilePic)
│   │   └── Post.js          # Post schema (image, caption, likes[], comments[])
│   ├── routes/
│   │   ├── auth.js          # POST /api/auth/register, /api/auth/login
│   │   ├── posts.js         # CRUD posts, likes, comments
│   │   └── users.js         # GET /api/users/me, PUT /api/users/profile
│   ├── middleware/
│   │   ├── auth.js          # JWT verification middleware
│   │   └── upload.js        # Multer image upload config
│   ├── uploads/             # Stored images (auto-created)
│   └── server.js
│
└── frontend/
    └── src/
        ├── components/
        │   ├── Navbar/       # Navbar with profile avatar + logout
        │   ├── Post/         # CreatePost + PostCard
        │   └── Profile/      # ProfileModal (edit profile)
        ├── pages/
        │   ├── Home.js       # Feed page
        │   ├── Login.js
        │   └── Register.js
        ├── redux/
        │   └── slices/
        │       ├── authSlice.js   # Auth state + async thunks
        │       └── postSlice.js   # Posts state + async thunks
        └── store/index.js
```

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/auth/register | ✗ | Register new user |
| POST | /api/auth/login | ✗ | Login |
| GET | /api/users/me | ✓ | Get current user |
| PUT | /api/users/profile | ✓ | Update profile (multipart) |
| GET | /api/posts | ✓ | Get all posts |
| POST | /api/posts | ✓ | Create post (multipart) |
| DELETE | /api/posts/:id | ✓ | Delete own post |
| PUT | /api/posts/:id/like | ✓ | Toggle like |
| POST | /api/posts/:id/comments | ✓ | Add comment |
| DELETE | /api/posts/:id/comments/:commentId | ✓ | Delete comment |

## Tech Stack

- **Frontend**: React 18, Redux Toolkit, React Router v6, Axios
- **Backend**: Node.js, Express.js, Mongoose, JWT, Bcrypt, Multer
- **Database**: MongoDB
