const express = require('express');
const router = express.Router();

let comments = [
  { id: 1, post_id: 1, user_id: 2, text: 'Great post!', created_at: new Date() }
];

// CREATE
router.post('/', (req, res) => {
  const { post_id, user_id, text } = req.body;
  if (!post_id || !user_id || !text)
    return res.status(400).json({ message: 'Missing required fields' });

  const newComment = {
    id: comments.length + 1,
    post_id,
    user_id,
    text,
    created_at: new Date()
  };
  comments.push(newComment);
  res.status(201).json(newComment);
});

// READ (All for Post)
router.get('/post/:postId', (req, res) => {
  const postComments = comments.filter(c => c.post_id === parseInt(req.params.postId));
  res.json(postComments);
});

// UPDATE
router.put('/:id', (req, res) => {
  const { text } = req.body;
  const comment = comments.find(c => c.id === parseInt(req.params.id));
  if (!comment) return res.status(404).json({ message: 'Comment not found' });

  comment.text = text || comment.text;
  res.json(comment);
});

// DELETE
router.delete('/:id', (req, res) => {
  const commentIndex = comments.findIndex(c => c.id === parseInt(req.params.id));
  if (commentIndex === -1) return res.status(404).json({ message: 'Comment not found' });

  comments.splice(commentIndex, 1);
  res.status(204).send();
});

module.exports = router;
