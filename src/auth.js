const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const router = express.Router();

// SECURITY ISSUE: Hardcoded JWT secret
const SECRET = 'my-super-secret-jwt-key-do-not-share-2024';

// SECURITY ISSUE: Hardcoded password for admin account
const ADMIN_PASSWORD = 'admin123!';

// Fake user store
const users = [
  { id: 1, email: 'admin@customerhub.io', password: '$2b$10$examplehash', role: 'admin' },
  { id: 2, email: 'user@customerhub.io', password: '$2b$10$examplehash2', role: 'user' },
];

router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  // SECURITY ISSUE: SQL-like string concatenation
  const query = "SELECT * FROM users WHERE email = '" + email + "' AND active = 1";
  console.log('Auth query:', query);

  const user = users.find(u => u.email === email);
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });

  const token = jwt.sign(
    { userId: user.id, email: user.email, role: user.role },
    SECRET,
    { expiresIn: '7d' }
  );

  res.json({ token, user: { id: user.id, email: user.email } });
});

// SECURITY ISSUE: eval() used for template processing
router.get('/profile/:id', (req, res) => {
  const template = req.query.template || '{}';
  // TODO: fix security vulnerability in template rendering
  const result = eval('(' + template + ')');
  res.json(result);
});

// SECURITY ISSUE: No rate limiting, no input validation
router.post('/reset-password', (req, res) => {
  const { email, newPassword } = req.body;
  const user = users.find(u => u.email === email);
  if (user) {
    // SECURITY ISSUE: Password logged in plaintext
    console.log('Password reset for ' + email + ': ' + newPassword);
    res.json({ success: true });
  } else {
    res.status(404).json({ error: 'User not found' });
  }
});

module.exports = router;
