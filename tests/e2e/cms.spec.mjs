import { test, expect } from '@playwright/test';

test.describe('Modular CMS E2E', () => {
  test('Dashboard loads stats from backend API', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: /Dashboard/i })).toBeVisible();
    await expect(page.getByText('Total Konsep')).toBeVisible();
    await expect(page.getByText('Total Topics')).toBeVisible();
    await expect(page.getByText('Due Today')).toBeVisible();
  });

  test('Can navigate across CMS modules', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('link', { name: 'LIB' }).click();
    await expect(page.getByRole('heading', { name: /Concept Library/i })).toBeVisible();

    await page.getByRole('link', { name: 'REC' }).click();
    await expect(page.getByRole('heading', { name: /Active Recall/i })).toBeVisible();

    await page.getByRole('link', { name: 'TOP' }).click();
    await expect(page.getByRole('heading', { name: /Topics/i })).toBeVisible();
  });

  test('Can create and delete a post from the UI', async ({ page }) => {
    const title = `Post Playwright ${Date.now()}`;
    await page.goto('/posts');
    await expect(page.getByRole('heading', { name: 'Posts' })).toBeVisible();

    await page.getByLabel('Judul').fill(title);
    await page.getByLabel('Ringkasan').fill('Testing UI flow dengan Playwright.');
    await page.getByLabel('Status').selectOption('published');
    await page.getByRole('button', { name: 'Simpan Post' }).click();

    const row = page.locator('tr', { hasText: title });
    await expect(row).toBeVisible();
    await expect(row.getByText('published')).toBeVisible();

    await row.getByRole('button', { name: 'Hapus' }).click();
    await expect(row).toHaveCount(0);
  });

  test('Can login from /login page', async ({ page }) => {
    await page.goto('/login');
    await expect(page.getByRole('heading', { name: 'Login CMS' })).toBeVisible();
    await page.getByRole('button', { name: 'Masuk' }).click();
    await expect(page).toHaveURL('/');
    await expect(page.getByText('Owner')).toBeVisible();
  });
});
