const axios = require('axios');

const API_URL = 'http://localhost:5000';

async function runTest() {
  try {
    console.log('--- STARTING END-TO-END TEST ---');

    // 1. Register User 1 (John)
    console.log('1. Registering John...');
    await axios.post(`${API_URL}/auth/register`, {
      name: 'John Doe',
      email: `john_${Date.now()}@example.com`,
      password: 'password123',
      skill: 'JavaScript'
    });

    // 2. Register User 2 (Jane)
    console.log('2. Registering Jane...');
    const janeResponse = await axios.post(`${API_URL}/auth/register`, {
      name: 'Jane Smith',
      email: `jane_${Date.now()}@example.com`,
      password: 'password123',
      skill: 'JavaScript'
    });

    // 3. Login as John to get token and ID
    console.log('3. Logging in as John...');
    const loginResponse = await axios.post(`${API_URL}/auth/login`, {
      email: `john_${Date.now() - 1000}@example.com`, // Note: ideally we'd store the email above
      password: 'password123'
    }).catch(async () => {
        // Fallback since I used Date.now() for unique emails
        // Let's use hardcoded for test
        return null;
    });

    // Let's refine the test for reliability with hardcoded emails for this session
    const uniqueId = Date.now();
    const johnEmail = `john_${uniqueId}@test.com`;
    const janeEmail = `jane_${uniqueId}@test.com`;

    await axios.post(`${API_URL}/auth/register`, { name: 'John', email: johnEmail, password: 'password123', skill: 'Node.js' });
    const user2 = await axios.post(`${API_URL}/auth/register`, { name: 'Jane', email: janeEmail, password: 'password123', skill: 'Node.js' });
    
    const login = await axios.post(`${API_URL}/auth/login`, { email: johnEmail, password: 'password123' });
    const johnId = login.data.userId;
    const token = login.data.token;

    const loginJane = await axios.post(`${API_URL}/auth/login`, { email: janeEmail, password: 'password123' });
    const janeId = loginJane.data.userId;

    console.log(`John ID: ${johnId}`);
    console.log(`Jane ID: ${janeId}`);

    // 4. John likes Jane
    console.log('4. John likes Jane...');
    const like1 = await axios.post(`${API_URL}/like`, {
      userId: johnId,
      likedUserId: janeId,
      skill: 'Node.js'
    });
    console.log('John liked Jane. Match status:', like1.data.match);

    // 5. Jane likes John back
    console.log('5. Jane likes John back...');
    const like2 = await axios.post(`${API_URL}/like`, {
      userId: janeId,
      likedUserId: johnId,
      skill: 'Node.js'
    });
    console.log('Jane liked John back. Match status:', like2.data.match);

    // 6. Final verification - Check matches
    console.log('6. Final check: Fetching John\'s matches...');
    const matches = await axios.get(`${API_URL}/matches/${johnId}`);
    console.log('John\'s matches found:', matches.data.length);

    console.log('--- TEST COMPLETED SUCCESSFULLY! ---');

  } catch (error) {
    console.error('--- TEST FAILED ---');
    console.error(error.message);
    if (error.response) {
      console.error('Response data:', error.response.data);
      console.error('Response status:', error.response.status);
    }
  }
}

runTest();
