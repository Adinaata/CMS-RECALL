import { test, expect } from '@playwright/test';

const API_BASE = 'http://localhost:5000/api/v1';

test.describe('Knowledge Recall CMS API', () => {
  test('Auth guard rejects unauthenticated mutations with 401', async ({ request }) => {
    const topicRes = await request.post(`${API_BASE}/topics`, {
      data: { name: 'Unauthorized Topic' },
    });
    expect(topicRes.status()).toBe(401);

    const conceptRes = await request.post(`${API_BASE}/concepts`, {
      data: { topicId: 'top-react-hooks', title: 'Test', summary: 'Summary test' },
    });
    expect(conceptRes.status()).toBe(401);

    const reviewRes = await request.post(`${API_BASE}/reviews/fc-1`, {
      data: { rating: 'good' },
    });
    expect(reviewRes.status()).toBe(401);
  });

  test('Validation returns 400 and missing resource returns 404', async ({ request }) => {
    const loginRes = await request.post(`${API_BASE}/auth/login`, {
      data: { email: 'owner@recallcms.local', password: 'owner123' },
    });
    expect(loginRes.ok()).toBeTruthy();
    const { token } = (await loginRes.json()).data;

    const badConcept = await request.post(`${API_BASE}/concepts`, {
      headers: { Authorization: `Bearer ${token}` },
      data: { title: 'A', summary: 'x' },
    });
    expect(badConcept.status()).toBe(400);

    const notFound = await request.get(`${API_BASE}/concepts/non-existent-slug-999`);
    expect(notFound.status()).toBe(404);
  });

  test('Search and filter concepts (?q=useMemo&topic=react-hooks)', async ({ request }) => {
    const res = await request.get(`${API_BASE}/concepts?q=useMemo&topic=react-hooks`);
    expect(res.ok()).toBeTruthy();
    const body = await res.json();
    expect(body.success).toBe(true);
    expect(body.data.some((c) => c.title === 'useMemo')).toBe(true);
  });

  test('Full CRUD + SM-2 review flow + dashboard summary', async ({ request }) => {
    const loginRes = await request.post(`${API_BASE}/auth/login`, {
      data: { email: 'owner@recallcms.local', password: 'owner123' },
    });
    const { token } = (await loginRes.json()).data;
    const headers = { Authorization: `Bearer ${token}` };

    // 1. Create Topic
    const topicRes = await request.post(`${API_BASE}/topics`, {
      headers,
      data: { name: `Playwright Topic ${Date.now()}` },
    });
    expect(topicRes.status()).toBe(201);
    const topicId = (await topicRes.json()).data.id;

    // 2. Create Concept
    const conceptRes = await request.post(`${API_BASE}/concepts`, {
      headers,
      data: {
        topicId,
        title: `Playwright Hook ${Date.now()}`,
        summary: 'Ringkasan konsep untuk pengujian SM-2.',
        tags: ['playwright-test'],
      },
    });
    expect(conceptRes.status()).toBe(201);
    const conceptId = (await conceptRes.json()).data.id;

    // 3. Create Flashcard
    const fcRes = await request.post(`${API_BASE}/concepts/${conceptId}/flashcards`, {
      headers,
      data: {
        question: 'Apa tujuan tes ini?',
        answer: 'Memastikan SM-2 dan CRUD berjalan.',
      },
    });
    expect(fcRes.status()).toBe(201);
    const flashcardId = (await fcRes.json()).data.id;

    // 4. Verify flashcard appears in /reviews/due
    const dueRes = await request.get(`${API_BASE}/reviews/due`);
    expect(dueRes.ok()).toBeTruthy();
    const dueBody = await dueRes.json();
    expect(dueBody.data.some((fc) => fc.id === flashcardId)).toBe(true);

    // 5. Submit 'easy' review and verify intervalDays increases & log recorded
    const reviewRes = await request.post(`${API_BASE}/reviews/${flashcardId}`, {
      headers,
      data: { rating: 'easy' },
    });
    expect(reviewRes.ok()).toBeTruthy();
    const reviewData = (await reviewRes.json()).data;
    expect(reviewData.flashcard.intervalDays).toBeGreaterThanOrEqual(4);
    expect(reviewData.log.rating).toBe('easy');

    const logsRes = await request.get(`${API_BASE}/reviews/logs`);
    expect(logsRes.ok()).toBeTruthy();
    const logsBody = await logsRes.json();
    expect(logsBody.data.some((l) => l.flashcardId === flashcardId)).toBe(true);

    // 6. Verify dashboard summary structure
    const dashRes = await request.get(`${API_BASE}/dashboard/summary`);
    expect(dashRes.ok()).toBeTruthy();
    const dash = (await dashRes.json()).data;
    expect(typeof dash.totalTopics).toBe('number');
    expect(typeof dash.totalConcepts).toBe('number');
    expect(typeof dash.dueCount).toBe('number');
    expect(typeof dash.streakDays).toBe('number');
    expect(dash.masteryBreakdown).toHaveProperty('forgot');
    expect(dash.masteryBreakdown).toHaveProperty('mastered');

    // 7. Cleanup test data
    expect((await request.delete(`${API_BASE}/concepts/${conceptId}`, { headers })).ok()).toBeTruthy();
    expect((await request.delete(`${API_BASE}/topics/${topicId}`, { headers })).ok()).toBeTruthy();
  });
});
