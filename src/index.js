const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const helmet = require('helmet');
const { Pool } = require('pg');
const redis = require('redis');
const path = require('path');
require('dotenv').config();

// Initialize Express app
const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(morgan('dev'));
app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Database connection
const pool = new Pool({
  user: process.env.POSTGRES_USER || 'devuser',
  host: process.env.POSTGRES_HOST || 'db',
  database: process.env.POSTGRES_DB || 'devdb',
  password: process.env.POSTGRES_PASSWORD || 'devpassword',
  port: 5432,
});

// Redis client
const redisClient = redis.createClient({
  url: `redis://${process.env.REDIS_HOST || 'redis'}:6379`
});

(async () => {
  await redisClient.connect();
})();

// Cache middleware
const cacheMiddleware = async (req, res, next) => {
  const key = `app:${req.originalUrl}`;
  
  try {
    const cachedResponse = await redisClient.get(key);
    if (cachedResponse) {
      console.log(`Cache hit for ${key}`);
      return res.json(JSON.parse(cachedResponse));
    }
    
    // Attach a function to store the response in cache
    res.setCache = (data, ttl = 60) => {
      redisClient.setEx(key, ttl, JSON.stringify(data));
    };
    
    next();
  } catch (error) {
    console.error('Cache error:', error);
    next();
  }
};

// Routes
app.get('/', (req, res) => {
  res.send('Docker Development Workflow Demo');
});

// API endpoint with caching
app.get('/api/users', cacheMiddleware, async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM users');
    const users = result.rows;
    
    // Cache the response for 60 seconds
    res.setCache(users, 60);
    
    res.json(users);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ error: 'Database error' });
  }
});

// CPU-intensive endpoint for testing
app.get('/api/compute/:n', (req, res) => {
  const n = parseInt(req.params.n, 10) || 30;
  
  const fibonacci = (num) => {
    if (num <= 1) return num;
    return fibonacci(num - 1) + fibonacci(num - 2);
  };
  
  const result = fibonacci(n);
  res.json({ result });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
app.listen(port, '0.0.0.0', () => {
  console.log(`Server running on port ${port}`);
  console.log(`Environment: ${process.env.NODE_ENV}`);
});

module.exports = app;
