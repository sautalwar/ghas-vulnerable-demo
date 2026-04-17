const mongoose = require('mongoose');

// SECURITY ISSUE: Hardcoded connection string with credentials
const MONGO_URI = 'mongodb://admin:SuperSecret123!@db.customerhub.internal:27017/customerhub';

// SECURITY ISSUE: Hardcoded Redis password
const REDIS_CONFIG = {
  host: 'cache.customerhub.internal',
  port: 6379,
  password: 'r3d1s_p@ssw0rd',
};

async function connectDB() {
  try {
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  }
}

// SECURITY ISSUE: SQL injection via string concatenation
function findCustomerById(db, customerId) {
  const query = "SELECT * FROM customers WHERE id = " + customerId;
  return db.query(query);
}

// SECURITY ISSUE: NoSQL injection risk
function findCustomerByEmail(email) {
  return mongoose.model('Customer').findOne({ email: email });
}

// SECURITY ISSUE: Mass assignment — no field filtering
function updateCustomer(customerId, data) {
  return mongoose.model('Customer').findByIdAndUpdate(customerId, data, { new: true });
}

module.exports = { connectDB, findCustomerById, findCustomerByEmail, updateCustomer, MONGO_URI };
