const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const app = express();
const port = 5000;

// Swagger setup
const swaggerDocument = YAML.load('./swagger.yaml');

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const postsRouter = require('./routes/posts');
const commentsRouter = require('./routes/comments');

app.use('/v1/posts', postsRouter);
app.use('/v1/comments', commentsRouter);

// Swagger Docs
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Default Route
app.get('/', (req, res) => {
  res.send('Welcome to the Blog CMS API (CRUD Version)');
});

// Start Server
app.listen(port, () => {
  console.log(`✅ Server running at http://localhost:${port}`);
  console.log(`📘 Swagger UI available at http://localhost:${port}/api-docs`);
});
