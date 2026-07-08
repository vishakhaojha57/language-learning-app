/**
 * API Verification Test Script
 * Tests all backend endpoints against the seeded data.
 * Run with: node test-api.js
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
  console.log('=== API Verification Tests ===\n');

  let allLessons = [];
  let frenchLessons = [];
  let firstLessonId = null;
  let quizQuestions = [];
  let token = null;

  // Login default user to get JWT token
  const loginRes = await fetch(`${BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'learner@example.com', password: 'password123' })
  });
  const loginBody = await loginRes.json();
  if (loginBody.success) {
    token = loginBody.data.token;
  }

  // --- Test 1: GET /api/lessons (all lessons) ---
  await test('GET /api/lessons — returns all 10 lessons', async () => {
    const res = await fetch(`${BASE_URL}/api/lessons`);
    const body = await res.json();
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(body.success === true, 'Expected success: true');
    assert(body.count === 10, `Expected 10 lessons, got ${body.count}`);
    allLessons = body.data;
  });

  // --- Test 2: GET /api/lessons?language=french (case-insensitive filter) ---
  await test('GET /api/lessons?language=french — returns 5 French lessons', async () => {
    const res = await fetch(`${BASE_URL}/api/lessons?language=french`);
    const body = await res.json();
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(body.count === 5, `Expected 5 French lessons, got ${body.count}`);
    assert(body.data.every(l => l.language === 'French'), 'All should be French');
    // Verify sorted by order ascending
    for (let i = 1; i < body.data.length; i++) {
      assert(body.data[i].order >= body.data[i - 1].order, 'Lessons not sorted by order');
    }
    frenchLessons = body.data;
    firstLessonId = frenchLessons[0]._id;
  });

  // --- Test 3: GET /api/lessons?language=German (capitalized) ---
  await test('GET /api/lessons?language=German — returns 5 German lessons', async () => {
    const res = await fetch(`${BASE_URL}/api/lessons?language=German`);
    const body = await res.json();
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(body.count === 5, `Expected 5 German lessons, got ${body.count}`);
  });

  // --- Test 4: GET /api/lessons?language=invalid ---
  await test('GET /api/lessons?language=invalid — returns 400', async () => {
    const res = await fetch(`${BASE_URL}/api/lessons?language=invalid`);
    assert(res.status === 400, `Expected 400, got ${res.status}`);
  });

  // --- Test 5: GET /api/lessons/:id (valid) ---
  await test('GET /api/lessons/:id — returns specific lesson', async () => {
    assert(firstLessonId, 'No lesson ID available from previous test');
    const res = await fetch(`${BASE_URL}/api/lessons/${firstLessonId}`);
    const body = await res.json();
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(body.data._id === firstLessonId, 'ID mismatch');
    assert(body.data.title, 'Lesson should have a title');
  });

  // --- Test 6: GET /api/lessons/:id (invalid ObjectId) ---
  await test('GET /api/lessons/invalidid — returns 400', async () => {
    const res = await fetch(`${BASE_URL}/api/lessons/invalidid`);
    assert(res.status === 400, `Expected 400, got ${res.status}`);
  });

  // --- Test 7: GET /api/lessons/:id (valid format but not found) ---
  await test('GET /api/lessons/507f1f77bcf86cd799439011 — returns 404', async () => {
    const res = await fetch(`${BASE_URL}/api/lessons/507f1f77bcf86cd799439011`);
    assert(res.status === 404, `Expected 404, got ${res.status}`);
  });

  // --- Test 8: GET /api/quiz/:lessonId ---
  await test('GET /api/quiz/:lessonId — returns 3 quiz questions', async () => {
    assert(firstLessonId, 'No lesson ID available');
    const res = await fetch(`${BASE_URL}/api/quiz/${firstLessonId}`);
    const body = await res.json();
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(body.count === 3, `Expected 3 questions, got ${body.count}`);
    assert(body.data[0].question, 'Question text should exist');
    assert(Array.isArray(body.data[0].options), 'Options should be an array');
    quizQuestions = body.data;
  });

  // --- Test 9: POST /api/quiz/submit (all correct answers) ---
  await test('POST /api/quiz/submit — scores 100% with correct answers', async () => {
    assert(quizQuestions.length > 0, 'No quiz questions available');
    const answers = quizQuestions.map(q => ({
      questionId: q._id,
      selectedOption: q.correctAnswer
    }));

    const res = await fetch(`${BASE_URL}/api/quiz/submit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ lessonId: firstLessonId, answers })
    });
    const body = await res.json();
    assert(res.status === 200, `Expected 200, got ${res.status}: ${JSON.stringify(body)}`);
    assert(body.success === true, 'Expected success: true');
    assert(body.data.score === 100, `Expected score 100, got ${body.data.score}`);
    assert(body.data.isCompleted === true, 'Should be completed at 100%');
    assert(body.data.correctAnswersCount === 3, `Expected 3 correct, got ${body.data.correctAnswersCount}`);
    assert(body.data.progressId, 'Should return a progressId');
  });

  // --- Test 10: POST /api/quiz/submit (all wrong answers) ---
  await test('POST /api/quiz/submit — scores 0% with wrong answers', async () => {
    const answers = quizQuestions.map(q => ({
      questionId: q._id,
      selectedOption: 'definitely_wrong_answer'
    }));

    const res = await fetch(`${BASE_URL}/api/quiz/submit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ lessonId: firstLessonId, answers })
    });
    const body = await res.json();
    assert(res.status === 200, `Expected 200, got ${res.status}`);
    assert(body.data.score === 0, `Expected score 0, got ${body.data.score}`);
    assert(body.data.isCompleted === false, 'Should not be completed at 0%');
  });

  // --- Test 11: POST /api/quiz/submit — missing/invalid token/fields → 401/400 ---
  await test('POST /api/quiz/submit — 401 without token', async () => {
    const res = await fetch(`${BASE_URL}/api/quiz/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lessonId: firstLessonId, answers: [] })
    });
    assert(res.status === 401, `Expected 401, got ${res.status}`);
  });

  await test('POST /api/quiz/submit — 400 when missing lessonId', async () => {
    const res = await fetch(`${BASE_URL}/api/quiz/submit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ answers: [] })
    });
    assert(res.status === 400, `Expected 400, got ${res.status}`);
  });

  console.log('\n=== Tests Complete ===');
}

runTests().catch(err => {
  console.error('Test runner error:', err);
  process.exit(1);
});
