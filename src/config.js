// INTENTIONALLY VULNERABLE — Demo purposes only
// All credentials are FAKE example values

// SECURITY ISSUE: Hardcoded AWS credentials
const AWS_CONFIG = {
  accessKeyId: 'DEMO_AKIA_FAKE_ACCESS_KEY_1234567890',
  secretAccessKey: 'DEMO_wJalrXUt_FAKE_SECRET_KEY_1234567890abcdef',
  region: 'us-east-1',
};

// SECURITY ISSUE: Hardcoded GitHub PAT
const GITHUB_TOKEN = 'ghp_DEMO_FAKE_TOKEN_abcdefghijklm';

// SECURITY ISSUE: Hardcoded Slack token
const SLACK_TOKEN = 'xoxb-demo-1234567890-AbCdEfGhIjKlMnOp';

// SECURITY ISSUE: Hardcoded JWT signing secret
const JWT_SECRET = 'my-super-secret-jwt-key-do-not-share-2024';

// SECURITY ISSUE: Hardcoded API key
const api_key = 'demo-api-key-1234567890abcdef';

// SECURITY ISSUE: Hardcoded database password
const DB_PASSWORD = 'SuperSecret123!';

module.exports = {
  AWS_CONFIG,
  GITHUB_TOKEN,
  SLACK_TOKEN,
  JWT_SECRET,
  api_key,
  DB_PASSWORD,
  MONGO_URI: 'mongodb://admin:' + DB_PASSWORD + '@db.customerhub.internal:27017/customerhub',
  REDIS_URI: 'redis://default:r3d1s_p@ssw0rd@cache.customerhub.internal:6379',
};
