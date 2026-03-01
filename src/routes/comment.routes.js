const express = require('express');
const router = express.Router();
const {
  createComment,
  updateComment,
  deleteComment
} = require('../controllers/comment.controllers');

// POST /comments - Create comment
router.post('/', createComment);

// PATCH /comments/:id - Update comment
router.patch('/:id', updateComment);

// DELETE /comments/:id - Delete comment
router.delete('/:id', deleteComment);

module.exports = router;