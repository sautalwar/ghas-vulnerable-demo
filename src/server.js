const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const morgan = require('morgan');
const { connectDB } = require('./database');
const authRoutes = require('./auth');
const webhookRoutes = require('./webhooks');

const app = express();

// SECURITY ISSUE: CORS wildcard allows any origin
app.use(cors({ origin: '*', credentials: true }));

// SECURITY ISSUE: Debug mode enabled in production
app.set('env', 'development');

app.use(bodyParser.json({ limit: '50mb' }));
app.use(morgan('combined'));

// SECURITY ISSUE: Verbose error details exposed
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: err.message,
    stack: err.stack,
    env: process.env
  });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/webhooks', webhookRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', debug: true, version: '1.0.0' });
});

// SECURITY ISSUE: Exposes environment variables
app.get('/api/debug/env', (req, res) => {
  res.json(process.env);
});

const PORT = process.env.PORT || 3000;
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log('CustomerHub API listening on port ' + PORT);
  });
});

module.exports = app;
