import { test, expect } from '@playwright/test';

const API_BASE = 'http://localhost:5000/api/v1';

test.describe('CMS Backend API', () => {
  test('GET /health returns ok status', async ({ request }) => {
    const res = await request.get(`${API_BASE}/health`);
    expect(res.ok()).toBeTruthy();

    const body = await res.json();
    expect(body.success).toBe(true);
    expect(body.data.status).toBe('ok');
  });

  test('CRUD /posts works end-to-end', async ({ request }) => {
    // Create
    const createRes = await request.post(`${API_BASE}/posts`, {
      data: {
        title: 'Playwright API Test Post',
        excerpt: 'Dibuat dari automated test',
        status: 'draft',
      },
    });
    expect(createRes.status()).toBe(201);
    const created = await createRes.json();
    const postId = created.data.id;
    expect(created.data.slug).toBe('playwright-api-test-post');

    // Read
    const getRes = await request.get(`${API_BASE}/posts/${postId}`);
    expect(getRes.ok()).toBeTruthy();

    // Update
    const updateRes = await request.put(`${API_BASE}/posts/${postId}`, {
      data: { status: 'published' },
    });
    expect(updateRes.ok()).toBeTruthy();
    const updated = await updateRes.json();
    expect(updated.data.status).toBe('published');

    // Delete
    const deleteRes = await request.delete(`${API_BASE}/posts/${postId}`);
    expect(deleteRes.ok()).toBeTruthy();
  });

  test('GET /pages, /media, /users return success arrays', async ({ request }) => {
    for (const resource of ['pages', 'media', 'users']) {
      const res = await request.get(`${API_BASE}/${resource}`);
      expect(res.ok()).toBeTruthy();
      const body = await res.json();
      expect(body.success).toBe(true);
      expect(Array.isArray(body.data)).toBe(true);
    }
  });
});
