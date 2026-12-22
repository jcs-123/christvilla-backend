const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

dotenv.config();

// Connect to MongoDB Atlas (christvilla_database)
connectDB().catch((err) => {
  console.error('Initial MongoDB connection failed:', err.message);
});

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || '*',
    credentials: true,
  })
);
app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ extended: true, limit: '15mb' }));

if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// Serve uploaded media files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    system: 'Christ Villa Poor Home (MERN)',
    version: '1.0.0',
    uptime: `${Math.floor(process.uptime())}s`,
    timestamp: new Date().toISOString(),
  });
});

app.get('/', (req, res) => {
  res.json({
    name: 'Christ Villa Poor Home REST API',
    stack: 'MongoDB Atlas, Express.js, React, Node.js',
    endpoints: {
      health: '/api/health',
      auth: '/api/auth',
      public: '/api/public',
      admin: '/api/admin',
    },
  });
});

// Mount API routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/public', require('./routes/publicRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 4025;
const server = app.listen(PORT, () => {
  console.log(
    `[Christ Villa Backend] Server running in ${
      process.env.NODE_ENV || 'development'
    } mode on port ${PORT}`
  );
});

process.on('unhandledRejection', (err) => {
  console.error('[CRITICAL] Unhandled Rejection:', err);
  server.close(() => process.exit(1));
});
