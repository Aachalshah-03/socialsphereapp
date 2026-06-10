const router  = require('express').Router();
const auth    = require('../middleware/auth');
const upload  = require('../middleware/upload');
const User    = require('../models/User');

// Get current user
router.get('/me', auth, (req, res) => {
  res.json(req.user);
});

// Update profile — wrap multer manually so errors are caught
router.put('/profile', auth, (req, res, next) => {
  upload.single('profilePic')(req, res, async (err) => {
    if (err) return res.status(400).json({ message: err.message });
    try {
      const updates = {};
      if (req.body.username) updates.username = req.body.username;
      if (req.body.bio !== undefined) updates.bio = req.body.bio;
      if (req.file) updates.profilePic = `/uploads/${req.file.filename}`;

      const user = await User.findByIdAndUpdate(
        req.user._id,
        { $set: updates },
        { new: true, runValidators: true }
      ).select('-password');

      if (!user) return res.status(404).json({ message: 'User not found' });
      res.json(user);
    } catch (error) {
      next(error);
    }
  });
});

module.exports = router;
