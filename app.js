// app.js - Complete Node.js Application in a Single File

// ======================
// 1. REQUIRE DEPENDENCIES
// ======================
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const bodyParser = require('body-parser');

// =================
// 2. CONFIGURATION
// =================
const config = {
  app: {
    name: process.env.APP_NAME || 'MyNodeApp',
    port: process.env.PORT || 3000,
    env: process.env.NODE_ENV || 'development',
    jwtSecret: process.env.JWT_SECRET || 'your_jwt_secret_here'
  },
  db: {
    // In a real app, you would use a real database connection
    users: [
      { id: 1, username: 'admin', password: 'admin123', role: 'admin' },
      { id: 2, username: 'user', password: 'user123', role: 'user' }
    ]
  }
};

// ================
// 3. CREATE APP
// ================
const app = express();

// =================
// 4. MIDDLEWARE
// =================
app.use(morgan('dev')); // Logging
app.use(cors()); // Enable CORS
app.use(bodyParser.json()); // Parse JSON bodies
app.use(bodyParser.urlencoded({ extended: true })); // Parse URL-encoded bodies

// ===============
// 5. ROUTES
// ===============

// Health Check Endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK',
    app: config.app.name,
    timestamp: new Date() 
  });
});

// Home Route
app.get('/', (req, res) => {
  res.send(`
    <h1>Welcome to ${config.app.name}</h1>
    <p>Available endpoints:</p>
    <ul>
      <li>GET /health - Health check</li>
      <li>POST /login - User login</li>
      <li>GET /protected - Protected route (requires auth)</li>
      <li>GET /users - Get all users (admin only)</li>
    </ul>
  `);
});

// Login Route
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  
  // Find user
  const user = config.db.users.find(u => u.username === username);
  
  if (!user || user.password !== password) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  
  // In a real app, you would use JWT or sessions
  // For simplicity, we'll just return user data (without password)
  const { password: _, ...userData } = user;
  
  res.json({ 
    message: 'Login successful',
    user: userData,
    // In a real app, this would be a JWT token
    token: 'dummy-token-for-auth' 
  });
});

// Authentication Middleware
const authenticate = (req, res, next) => {
  const token = req.headers.authorization;
  
  // In a real app, you would verify a JWT token
  if (!token || token !== 'dummy-token-for-auth') {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  
  next();
};

// Admin Middleware
const isAdmin = (req, res, next) => {
  // In a real app, you would check user role from JWT or session
  const user = config.db.users.find(u => u.id === 1); // Hardcoded to admin
  
  if (!user || user.role !== 'admin') {
    return res.status(403).json({ error: 'Forbidden - Admin access required' });
  }
  
  next();
};

// Protected Route
app.get('/protected', authenticate, (req, res) => {
  res.json({ 
    message: 'You have accessed a protected route',
    data: 'Sensitive information here' 
  });
});

// Admin-only Route
app.get('/users', authenticate, isAdmin, (req, res) => {
  // Return users without passwords
  const users = config.db.users.map(({ password, ...user }) => user);
  res.json(users);
});

// ===================
// 6. ERROR HANDLING
// ===================

// 404 Handler
app.use((req, res, next) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// ================
// 7. START SERVER
// ================
app.listen(config.app.port, () => {
  console.log(`
  ${config.app.name} is running!
  Environment: ${config.app.env}
  Listening on port ${config.app.port}
  `);
});