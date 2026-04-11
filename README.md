# Social Media API

A production-style REST API for a social media backend built with Node.js, Express, and MongoDB.

## Highlights

- JWT authentication (signup/login)
- User profile management
- Post CRUD operations
- Like/unlike posts
- Add comments to posts
- Input validation and consistent JSON responses
- MongoDB models with Mongoose

## Tech Stack

- Node.js
- Express
- MongoDB + Mongoose
- JSON Web Token (JWT)
- bcryptjs

## Project Structure

```text
.
|-- config/
|   |-- db_connection.js
|-- controllers/
|   |-- post-controllers.js
|   |-- user-controllers.js
|-- middleware/
|   |-- auth-middleware.js
|-- models/
|   |-- post.js
|   |-- user.js
|-- routes/
|   |-- index-routes.js
|   |-- post-routes.js
|   |-- user-routes.js
|-- server.js
|-- .env
|-- package.json
```

## Getting Started

### 1. Clone and install

```bash
git clone <your-repository-url>
cd SocialMedia_API
npm install
```

### 2. Configure environment variables

Create or update .env with:

```env
PORT=3000
MONGODB_URI="mongodb://localhost:27017/socialmedia"
JWT_SECRET="your_jwt_secret_key"
```

### 3. Run the server

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

## Base URL

```text
http://localhost:3000/api/v1
```

## Authentication

Protected endpoints require this header:

```http
Authorization: Bearer <token>
```

A token is returned from signup and login.

## API Endpoints

### Health

- GET /health

### Users

- GET /users
- POST /users/signup
- POST /users/login
- GET /users/me (protected)
- PUT /users/me (protected)
- DELETE /users/me (protected)

Signup request example:

```json
{
  "name": "Andre",
  "email": "andre@example.com",
  "password": "secret123"
}
```

Login request example:

```json
{
  "email": "andre@example.com",
  "password": "secret123"
}
```

### Posts

- GET /posts
- GET /posts/:postId
- POST /posts (protected)
- PUT /posts/:postId (protected, owner only)
- DELETE /posts/:postId (protected, owner only)
- PATCH /posts/:postId/like (protected)
- POST /posts/:postId/comments (protected)

Create post request example:

```json
{
  "content": "My first post",
  "imageUrl": "https://example.com/image.jpg"
}
```

Add comment request example:

```json
{
  "text": "Great post!"
}
```

## Response Format

Typical success response:

```json
{
  "message": "Login successful",
  "token": "<jwt>",
  "user": {
    "id": "...",
    "name": "Andre",
    "email": "andre@example.com"
  }
}
```

Typical error response:

```json
{
  "message": "Invalid email or password"
}
```

## Security Notes

- Never commit real secrets in .env
- Use a strong JWT_SECRET in production
- Restrict database network access in deployed environments
- Add rate limiting and CORS configuration for public deployments

## Scripts

- npm start: Start the API server
- npm run dev: Start with nodemon

## Future Improvements

- Unit and integration tests (Jest + Supertest)
- API documentation with Swagger/OpenAPI
- Pagination and filtering for posts
- Follow system (followers/following)
- File upload support for post media

## License

ISC
