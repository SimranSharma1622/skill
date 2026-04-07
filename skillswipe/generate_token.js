const jwt = require('jsonwebtoken');
require('dotenv').config();

// You can manually generate a token for testing like this:
const token = jwt.sign(
  { userId: 'test_user_id_123' }, 
  process.env.JWT_SECRET || 'supersecretkey', 
  { expiresIn: '1h' }
);

console.log('--- TEST JWT TOKEN ---');
console.log(token);
console.log('-----------------------');
