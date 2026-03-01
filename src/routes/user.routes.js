const express = require('express');
const router = express.Router();
const upload = require('../middlewares/upload');
const {
  fetchUsers,
  fetchUser,
  createUser,
  updateUser,
  deleteUser
} = require('../controllers/user.controllers');

// GET /users - Get all users
router.get('/', fetchUsers);

// GET /users/:id - Get one user
router.get('/:id', fetchUser);

// POST /users - Create user (with optional file upload)
router.post('/', upload.single('profilePic'), createUser);

// PATCH /users/:id - Update user
router.patch('/:id', updateUser);

// DELETE /users/:id - Delete user
router.delete('/:id', deleteUser);

module.exports = router;