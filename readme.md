# 📰 Blog CMS API (Node.js + Express + Swagger UI)

A RESTful API for a simple blogging system that supports **full CRUD operations** (Create, Read, Update, Delete) for blog posts and comments.

This project demonstrates how to design, build, and document an API using **Node.js**, **Express**, and **Swagger UI (OpenAPI 3.0)** — perfect for technical writing and developer documentation portfolios.

---

## 🚀 Features

- 🧱 Node.js + Express backend  
- 🗃️ In-memory mock data (no database required)  
- 📝 CRUD operations for:
  - Posts
  - Comments  
- 📘 API documentation with Swagger UI  
- 🌐 RESTful endpoint structure with `/v1` versioning  

---

## 🧩 Technologies Used

| Technology | Purpose |
|-------------|----------|
| **Node.js** | Runtime environment |
| **Express.js** | Web framework |
| **Swagger UI** | Interactive API documentation |
| **OpenAPI 3.0** | API specification format |
| **YAMLJS** | Loads Swagger YAML file |
| **CORS** | Enables cross-origin access |

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/yourusername/blog-cms-api.git
cd blog-cms-api
````

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Start the Server

```bash
node app.js
```

The API will run on:

👉 **[http://localhost:5000](http://localhost:5000)**

Swagger UI docs available at:

👉 **[http://localhost:5000/api-docs](http://localhost:5000/api-docs)**

---

## 📘 API Documentation

This API follows **RESTful** conventions and is documented using **Swagger (OpenAPI 3.0)**.

### 🧭 Base URL

```
http://localhost:5000/v1
```

### 🧱 Resources

* `/posts` – manage blog posts
* `/comments` – manage comments

---

## 🔤 Endpoints Overview

### 📄 Posts

| Method   | Endpoint         | Description       |
| -------- | ---------------- | ----------------- |
| `GET`    | `/v1/posts`      | Get all posts     |
| `POST`   | `/v1/posts`      | Create a new post |
| `GET`    | `/v1/posts/{id}` | Get a post by ID  |
| `PUT`    | `/v1/posts/{id}` | Update a post     |
| `DELETE` | `/v1/posts/{id}` | Delete a post     |

#### 🧰 Example Request

**POST /v1/posts**

```json
{
  "title": "My First Blog",
  "content": "Hello world!",
  "author_id": 1
}
```

**Response (201)**

```json
{
  "id": 3,
  "title": "My First Blog",
  "content": "Hello world!",
  "author_id": 1,
  "created_at": "2025-11-09T12:34:56Z"
}
```

---

### 💬 Comments

| Method   | Endpoint                     | Description                 |
| -------- | ---------------------------- | --------------------------- |
| `GET`    | `/v1/comments/post/{postId}` | Get all comments for a post |
| `POST`   | `/v1/comments`               | Create a new comment        |
| `PUT`    | `/v1/comments/{id}`          | Update a comment            |
| `DELETE` | `/v1/comments/{id}`          | Delete a comment            |

#### 🧰 Example Request

**POST /v1/comments**

```json
{
  "post_id": 1,
  "user_id": 2,
  "text": "Great post!"
}
```

**Response (201)**

```json
{
  "id": 2,
  "post_id": 1,
  "user_id": 2,
  "text": "Great post!",
  "created_at": "2025-11-09T12:36:00Z"
}
```

---

## 📖 Swagger Documentation Preview

The interactive API documentation is automatically generated from the `swagger.yaml` file.

After running the app, visit:

👉 [http://localhost:5000/api-docs](http://localhost:5000/api-docs)

You’ll see an interface like this (example):

```
GET /v1/posts
POST /v1/posts
PUT /v1/posts/{id}
DELETE /v1/posts/{id}
```

Developers can test endpoints directly from the browser.

---

## 🧠 Project Structure

```
blog-cms-api/
│
├── app.js                 # Express app entry point
├── swagger.yaml           # OpenAPI 3.0 specification
├── routes/
│   ├── posts.js           # CRUD endpoints for posts
│   └── comments.js        # CRUD endpoints for comments
└── package.json
```

---

## 🧰 Example Workflow

1. Create a new post using `POST /v1/posts`
2. Retrieve all posts using `GET /v1/posts`
3. Add a comment with `POST /v1/comments`
4. Update or delete content using `PUT` or `DELETE` methods
5. View and test all endpoints in Swagger UI

---

## 🚀 Future Improvements

* Add database (MongoDB or PostgreSQL)
* Implement JWT authentication
* Add user management endpoints
* Add error response schemas
* Deploy to Render or Vercel

---
