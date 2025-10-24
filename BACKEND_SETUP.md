# Backend Setup Guide for HOME GROW

This guide explains how to set up your MongoDB + Express backend to work with the HOME GROW frontend.

## Required Backend Endpoints

Your Express backend should implement the following API endpoints:

### 1. POST `/api/auth/signup`
Register a new user.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword"
}
```

**Response (Success - 201):**
```json
{
  "success": true,
  "token": "jwt_token_here",
  "user": {
    "id": "user_mongodb_id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Response (Error - 400):**
```json
{
  "success": false,
  "message": "Email already exists"
}
```

### 2. POST `/api/auth/login`
Login an existing user.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securepassword"
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "token": "jwt_token_here",
  "user": {
    "id": "user_mongodb_id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Response (Error - 401):**
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

### 3. POST `/api/auth/logout`
Logout user (optional, mainly for session cleanup).

**Headers:**
```
Authorization: Bearer jwt_token_here
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

### 4. GET `/api/auth/verify`
Verify JWT token is still valid.

**Headers:**
```
Authorization: Bearer jwt_token_here
```

**Response (Success - 200):**
```json
{
  "success": true,
  "valid": true
}
```

**Response (Error - 401):**
```json
{
  "success": false,
  "message": "Invalid or expired token"
}
```

### 5. GET `/api/auth/me`
Get current user details.

**Headers:**
```
Authorization: Bearer jwt_token_here
```

**Response (Success - 200):**
```json
{
  "success": true,
  "user": {
    "id": "user_mongodb_id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

## CORS Configuration

Your Express backend MUST enable CORS to allow requests from the Lovable frontend:

```javascript
const cors = require('cors');

app.use(cors({
  origin: ['http://localhost:8080', 'https://your-lovable-app.lovable.app'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
```

## MongoDB User Schema Example

```javascript
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    maxlength: 255
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  }
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Method to compare passwords
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
```

## JWT Authentication Middleware Example

```javascript
const jwt = require('jsonwebtoken');

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ 
        success: false, 
        message: 'No token provided' 
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    return res.status(401).json({ 
      success: false, 
      message: 'Invalid or expired token' 
    });
  }
};

module.exports = authMiddleware;
```

## Environment Variables

Create a `.env` file in your backend:

```env
MONGODB_URI=mongodb://localhost:27017/homegrow
JWT_SECRET=your_secure_jwt_secret_key_here
PORT=5000
```

## Frontend Configuration

1. Create a `.env.local` file in your Lovable project root:

```env
VITE_API_URL=http://localhost:5000/api
```

2. For production, update to your deployed backend URL:

```env
VITE_API_URL=https://your-backend-api.com/api
```

## Testing Your Backend

Use these curl commands to test your endpoints:

```bash
# Signup
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Verify (replace TOKEN with actual JWT)
curl -X GET http://localhost:5000/api/auth/verify \
  -H "Authorization: Bearer TOKEN"
```

## Security Best Practices

1. ✅ Always hash passwords with bcrypt
2. ✅ Use strong JWT secrets (at least 32 characters)
3. ✅ Implement rate limiting to prevent brute force attacks
4. ✅ Validate and sanitize all inputs
5. ✅ Use HTTPS in production
6. ✅ Set appropriate JWT expiration times
7. ✅ Never log passwords or tokens
8. ✅ Implement CSRF protection if using cookies

## Next Steps

1. Set up your MongoDB database
2. Create your Express backend with the required endpoints
3. Deploy your backend to a hosting service (Heroku, Railway, DigitalOcean, etc.)
4. Update the `VITE_API_URL` in your Lovable project settings
5. Test the authentication flow

For questions or issues, check the console logs in both frontend and backend.
