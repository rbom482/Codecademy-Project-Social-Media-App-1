const express = require('express');
const router = express.Router();
const {
  fetchPosts,
  fetchPost,
  createPost,
  updatePost,
  deletePost
} = require('../controllers/post.controllers');

// GET /posts - Get all posts
router.get('/', fetchPosts);

// GET /posts/:id - Get one post
router.get('/:id', fetchPost);

// POST /posts - Create post
router.post('/', createPost);

// PATCH /posts/:id - Update post
router.patch('/:id', updatePost);

// DELETE /posts/:id - Delete post
router.delete('/:id', deletePost);

module.exports = router;