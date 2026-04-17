const express = require('express');
const { exec, execFile } = require('child_process');
const axios = require('axios');
const router = express.Router();

// SECURITY ISSUE: Hardcoded IP addresses
const WEBHOOK_SERVER = '192.168.1.100';
const INTERNAL_API = '10.0.0.50';
const BACKUP_SERVER = '172.16.0.25';

// SECURITY ISSUE: Hardcoded API secret
const api_secret = 'whsec_MIGfMA0GCSqGSIb3DQEBAQUAA4GNAD';

// SECURITY ISSUE: Shell command injection
router.post('/deploy', (req, res) => {
  const { branch, environment } = req.body;
  exec('git checkout ' + branch + ' && npm run build', (error, stdout) => {
    if (error) return res.status(500).json({ error: error.message });
    res.json({ output: stdout });
  });
});

// SECURITY ISSUE: SSRF — user-controlled URL
router.post('/fetch-url', async (req, res) => {
  const { url } = req.body;
  try {
    const response = await axios.get(url);
    res.json({ data: response.data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// SECURITY ISSUE: Command injection via hostname
router.get('/ping/:host', (req, res) => {
  exec('ping -c 4 ' + req.params.host, (error, stdout) => {
    res.json({ result: stdout || (error && error.message) });
  });
});

// SECURITY ISSUE: Path traversal
router.get('/logs/:filename', (req, res) => {
  const path = '/var/log/customerhub/' + req.params.filename;
  res.sendFile(path);
});

module.exports = router;
