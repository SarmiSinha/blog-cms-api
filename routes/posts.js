const express = require('express');
const router = express.Router();

let posts = [
  { id: 1, title: 'Hello World', content: 'First blog post', author_id: 1, created_at: new Date() },
  { id: 2, title: 'Learning Node.js', content: 'Express is awesome!', author_id: 2, created_at: new Date() }
];

// CREATE
router.post('/', (req, res) => {
  const { title, content, author_id } = req.body;
  if (!title || !content || !author_id)
    return res.status(400).json({ message: 'Missing required fields' });

  const newPost = {
    id: posts.length + 1,
    title,
    content,
    author_id,
    created_at: new Date()
  };
  posts.push(newPost);
  res.status(201).json(newPost);
});

// READ (All)
router.get('/', (req, res) => {
  const page = parseInt(req.query.page) || 1;
  res.json({ page, total_pages: 1, posts });
});

// READ (One)
router.get('/:id', (req, res) => {
  const post = posts.find(p => p.id === parseInt(req.params.id));
  if (!post) return res.status(404).json({ message: 'Post not found' });
  res.json(post);
});

// UPDATE
router.put('/:id', (req, res) => {
  const { title, content } = req.body;
  const post = posts.find(p => p.id === parseInt(req.params.id));
  if (!post) return res.status(404).json({ message: 'Post not found' });

  post.title = title || post.title;
  post.content = content || post.content;
  res.json(post);
});

// DELETE
router.delete('/:id', (req, res) => {
  const postIndex = posts.findIndex(p => p.id === parseInt(req.params.id));
  if (postIndex === -1) return res.status(404).json({ message: 'Post not found' });

  posts.splice(postIndex, 1);
  res.status(204).send();
});

module.exports = router;
