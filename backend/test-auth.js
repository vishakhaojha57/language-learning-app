/**
 * Auth API Verification Test Script
 * Tests register + login endpoints, plus confirms existing endpoints still work.
 */

const BASE_URL = 'http://localhost:5000';

async function test(name, fn) {
  try {
    await fn();
    console.log(`✅ PASS: ${name}`);
  } catch (err) {
    console.error(`❌ FAIL: ${name}`);
    console.error(`   Error: ${err.message}`);
  }
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

async function runTests() {
  console.log('=== Auth + Regression Verification Tests ===\n');

  const testEmail = `testuser_${Date.now()}@example.com`;
  const testUsername = `testuser_${Date.now()}`;
  const testPassword = 'SecurePass123';
  let registeredUserId = null;
  let jwtToken = null;

  // --- Test 1: Register a new user ---
  await test('POST /api/auth/register — creates new user', async () => {
    const res = await fetch(`${BASE_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: testUsername, email: testEmail, password: testPassword }),
    });
    const body = await res.json();
    assert(res.status === 201, `Expected 201, got ${res.status}: ${JSON.stringify(body)}`);
    assert(body.success === true, 'Expected success: true');
    assert(body.data._id, 'Should return user _id');
    assert(body.data.username === testUsername, 'Username mismatch');
    assert(body.data.email === testEmail.toLowerCase(), 'Email mismatch');
    assert(!body.data.password, 'Password should NOT be returned');
    registeredUserId = body.data._id;
  });

  // --- Test 2: Register with duplicate email → 400 ---
  await test('POST /api/auth/register — 400 on duplicate email', async () => {
    const res = await fetch(`${BASE_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'another_user', email: testEmail, password: 'AnotherPass1' }),
    });
    const body = await res.json();
    assert(res.status === 400, `Expected 400, got ${res.status}: ${JSON.stringify(body)}`);
    assert(body.success === false, 'Expected success: false');
  });

  // --- Test 3: Register with missing fields → 400 ---
  await test('POST /api/auth/register — 400 on missing fields', async () => {
    const res = await fetch(`${BASE_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'nopass@test.com' }),
    });
    assert(res.status === 400, `Expected 400, got ${res.status}`);
  });

  // --- Test 4: Login with correct credentials ---
  await test('POST /api/auth/login — returns JWT token', async () => {
    const res = await fetch(`${BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: testEmail, password: testPassword }),
    });
    const body = await res.json();
    assert(res.status === 200, `Expected 200, got ${res.status}: ${JSON.stringify(body)}`);
    assert(body.success === true, 'Expected success: true');
    assert(body.data.token, 'Should return a JWT token');
    assert(body.data.token.split('.').length === 3, 'Token should have 3 JWT segments');
    assert(body.data._id === registeredUserId, 'User ID should match');
    assert(body.data.email === testEmail.toLowerCase(), 'Email should match');
    jwtToken = body.data.token;
  });

  // --- Test 5: Login with wrong password → 401 ---
  await test('POST /api/auth/login — 401 on wrong password', async () => {
    const res = await fetch(`${BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: testEmail, password: 'WrongPassword!' }),
    });
    assert(res.status === 401, `Expected 401, got ${res.status}`);
  });

  // --- Test 6: Login with nonexistent email → 401 ---
  await test('POST /api/auth/login — 401 on nonexistent email', async () => {
    const res = await fetch(`${BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'ghost@nowhere.com', password: 'anything' }),
    });
    assert(res.status === 401, `Expected 401, got ${res.status}`);
  });

  // --- Test 7: Login with missing fields → 400 ---
  await test('POST /api/auth/login — 400 on missing fields', async () => {
    const res = await fetch(`${BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    });
    assert(res.status === 400, `Expected 400, got ${res.status}`);
  });

  // --- Test 8: Register a new user with name instead of username ---
  await test('POST /api/auth/register — creates new user with name', async () => {
    const uniqueName = `John_${Date.now()}`;
    const res = await fetch(`${BASE_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: uniqueName, email: `john_${Date.now()}@example.com`, password: testPassword }),
    });
    const body = await res.json();
    assert(res.status === 201, `Expected 201, got ${res.status}: ${JSON.stringify(body)}`);
    assert(body.success === true, 'Expected success: true');
    assert(body.data.name === uniqueName, 'Name mismatch');
    assert(body.data.username === uniqueName, 'Username mismatch');
  });

  // --- Test 9: GET /api/progress without auth token → 401 ---
  await test('GET /api/progress — 401 without token', async () => {
    const res = await fetch(`${BASE_URL}/api/progress`);
    assert(res.status === 401, `Expected 401, got ${res.status}`);
  });

  // --- Test 10: POST /api/progress without auth token → 401 ---
  await test('POST /api/progress — 401 without token', async () => {
    const res = await fetch(`${BASE_URL}/api/progress`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lessonId: '507f1f77bcf86cd799439011', score: 80 }),
    });
    assert(res.status === 401, `Expected 401, got ${res.status}`);
  });

  // --- Test 11: POST /api/progress with valid token → saves progress ---
  await test('POST /api/progress — saves progress with token', async () => {
    // Fetch a valid lesson first
    const lessonsRes = await fetch(`${BASE_URL}/api/lessons`);
    const lessonsBody = await lessonsRes.json();
    const lessonId = lessonsBody.data[0]._id;

    const res = await fetch(`${BASE_URL}/api/progress`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${jwtToken}`,
      },
      body: JSON.stringify({ lessonId, score: 70 }),
    });

    const body = await res.json();
    assert(res.status === 200, `Expected 200, got ${res.status}: ${JSON.stringify(body)}`);
    assert(body.success === true, 'Expected success: true');
    assert(body.data.score === 70, `Expected score 70, got ${body.data.score}`);
    assert(body.data.isCompleted === true, 'Expected isCompleted to be true (score >= 60)');
    assert(body.overallProgressPercentage > 0, 'Overall progress percentage should be > 0');
  });

  // --- Test 12: GET /api/progress with valid token → returns overall progress ---
  await test('GET /api/progress — returns progress with token', async () => {
    const res = await fetch(`${BASE_URL}/api/progress`, {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    });

    const body = await res.json();
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(body.success === true, 'Expected success: true');
    assert(body.overallProgressPercentage > 0, 'Expected progress percentage');
    assert(body.data.length > 0, 'Expected progress data array to have records');
  });

  // --- Test 13: POST /api/progress with lower score → does NOT overwrite higher score ---
  await test('POST /api/progress — preserves higher score (maximum scores check)', async () => {
    const lessonsRes = await fetch(`${BASE_URL}/api/lessons`);
    const lessonsBody = await lessonsRes.json();
    const lessonId = lessonsBody.data[0]._id;

    // Submit a lower score of 50
    const res = await fetch(`${BASE_URL}/api/progress`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${jwtToken}`,
      },
      body: JSON.stringify({ lessonId, score: 50 }),
    });

    const body = await res.json();
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(body.data.score === 70, `Expected preserved maximum score of 70, got ${body.data.score}`);
  });

  // --- REGRESSION: Existing endpoints still work ---
  console.log('\n--- Regression: Existing Endpoints ---');

  await test('GET /api/lessons — still returns lessons', async () => {
    const res = await fetch(`${BASE_URL}/api/lessons`);
    const body = await res.json();
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(body.success === true, 'Expected success: true');
    assert(body.count > 0, 'Should have seeded lessons');
  });

  await test('GET /api/lessons?language=french — still filters', async () => {
    const res = await fetch(`${BASE_URL}/api/lessons?language=french`);
    const body = await res.json();
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(body.count === 5, `Expected 5 French, got ${body.count}`);
  });

  await test('GET / — health check still works', async () => {
    const res = await fetch(`${BASE_URL}/`);
    const body = await res.json();
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(body.message.includes('running'), 'Health check message expected');
  });

  console.log('\n=== All Tests Complete ===');
}

runTests().catch((err) => {
  console.error('Test runner error:', err);
  process.exit(1);
});
