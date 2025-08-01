# EzyGate Backend API

A comprehensive backend API for the EzyGate Community Management System.

## Features

- User authentication (signup/login) with JWT tokens
- Password hashing with bcrypt
- Role-based authorization (resident, guard, admin, manager)
- Profile management
- MongoDB integration with Mongoose
- CORS enabled for frontend integration

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Environment Variables:**
   Create a `.env` file in the root directory with the following variables:
   ```
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/ezygate
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   ```

3. **Start MongoDB:**
   Make sure MongoDB is running on your system.

4. **Run the server:**
   ```bash
   # Development mode (with auto-restart)
   npm run dev
   
   # Production mode
   npm start
   ```

## API Endpoints

### Authentication

#### POST `/api/users/signup`
Register a new user.

**Request Body:**
```json
{
  "name": "John Doe",
  "emailOrPhone": "john@example.com",
  "password": "password123",
  "role": "resident",
  "societyId": "optional-society-id"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "_id": "user-id",
      "name": "John Doe",
      "emailOrPhone": "john@example.com",
      "role": "resident",
      "societyId": null,
      "createdAt": "2024-01-01T00:00:00.000Z"
    },
    "token": "jwt-token"
  }
}
```

#### POST `/api/users/login`
Login with existing credentials.

**Request Body:**
```json
{
  "emailOrPhone": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "_id": "user-id",
      "name": "John Doe",
      "emailOrPhone": "john@example.com",
      "role": "resident",
      "societyId": null,
      "createdAt": "2024-01-01T00:00:00.000Z"
    },
    "token": "jwt-token"
  }
}
```

### Profile Management

#### GET `/api/users/profile`
Get current user profile (requires authentication).

**Headers:**
```
Authorization: Bearer <jwt-token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "_id": "user-id",
      "name": "John Doe",
      "emailOrPhone": "john@example.com",
      "role": "resident",
      "societyId": null,
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

#### PUT `/api/users/profile`
Update user profile (requires authentication).

**Headers:**
```
Authorization: Bearer <jwt-token>
```

**Request Body:**
```json
{
  "name": "John Smith",
  "emailOrPhone": "johnsmith@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "data": {
    "user": {
      "_id": "user-id",
      "name": "John Smith",
      "emailOrPhone": "johnsmith@example.com",
      "role": "resident",
      "societyId": null,
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  }
}
```

## User Roles

- **resident**: Regular community resident
- **guard**: Security guard
- **manager**: Society manager
- **admin**: System administrator

## Error Responses

All endpoints return consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error message (in development)"
}
```

## Authentication

Protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <jwt-token>
```

Tokens expire after 7 days.

## Development

- **Auto-restart**: Use `npm run dev` for development with nodemon
- **Logs**: Check console for detailed error logs
- **Database**: MongoDB with Mongoose ODM
- **Security**: bcrypt for password hashing, JWT for tokens

## Production Considerations

1. Change the JWT_SECRET to a strong, unique key
2. Use environment variables for all sensitive data
3. Set NODE_ENV=production
4. Use a production MongoDB instance
5. Implement rate limiting
6. Add input validation middleware
7. Set up proper logging 