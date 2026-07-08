/**
 * Root-level Authentication Test Script
 * Makes programmatic POST requests to register and login a test user,
 * printing success responses and the generated JWT token cleanly.
 *
 * Usage: node test-auth.js
 */

const BASE_URL = 'http://localhost:5000';

async function runAuthWorkflow() {
  console.log('----------------------------------------------------');
  console.log('🚀 Starting Programmatic Auth Workflow Test...');
  console.log('----------------------------------------------------\n');

  const uniqueId = Date.now();
  const testUserData = {
    name: `Test User ${uniqueId}`,
    email: `test_user_${uniqueId}@example.com`,
    password: 'SecurePassword123!',
  };

  console.log('✏️  User Data to Register:');
  console.log(JSON.stringify(testUserData, null, 2));
  console.log();

  try {
    // 1. Register the user
    console.log(`📤 Sending POST request to ${BASE_URL}/api/auth/register...`);
    const registerResponse = await fetch(`${BASE_URL}/api/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testUserData),
    });

    const registerBody = await registerResponse.json();

    if (!registerResponse.ok) {
      throw new Error(`Registration failed (${registerResponse.status}): ${JSON.stringify(registerBody)}`);
    }

    console.log('✅ Registration SUCCESS!');
    console.log('Response payload:');
    console.log(JSON.stringify(registerBody, null, 2));
    console.log();

    // 2. Login the user
    const loginPayload = {
      email: testUserData.email,
      password: testUserData.password,
    };

    console.log(`📥 Sending POST request to ${BASE_URL}/api/auth/login...`);
    const loginResponse = await fetch(`${BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(loginPayload),
    });

    const loginBody = await loginResponse.json();

    if (!loginResponse.ok) {
      throw new Error(`Login failed (${loginResponse.status}): ${JSON.stringify(loginBody)}`);
    }

    console.log('✅ Login SUCCESS!');
    console.log('Response payload:');
    console.log(JSON.stringify(loginBody, null, 2));
    console.log();

    console.log('====================================================');
    console.log('🔑 GENERATED JWT TOKEN:');
    console.log('----------------------------------------------------');
    console.log(loginBody.data.token);
    console.log('====================================================\n');

  } catch (error) {
    console.error('❌ Error during authentication workflow:', error.message);
    console.error('Make sure the backend server is running on http://localhost:5000');
  }
}

runAuthWorkflow();
