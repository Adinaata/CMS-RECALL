import { test, expect } from '@playwright/test';

test.describe('Knowledge Recall CMS E2E', () => {
  test('Dashboard displays telemetry, mastery breakdown, and pinned concepts', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: /Dashboard/i })).toBeVisible();
    await expect(page.getByText('Total Konsep')).toBeVisible();
    await expect(page.getByText('Due Today')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Mulai Review Sekarang' })).toBeVisible();
    await expect(page.getByRole('link', { name: /\[ useEffect \]/ })).toBeVisible();
  });

  test('Concepts Library supports search and URL topic filter', async ({ page }) => {
    await page.goto('/concepts');
    await expect(page.getByRole('heading', { name: /Concept Library/i })).toBeVisible();

    await page.getByLabel('Topic').selectOption('react-hooks');
    await expect(page).toHaveURL(/topic=react-hooks/);

    await page.getByPlaceholder('Cari useMemo, useEffect...').fill('useMemo');
    await expect(page).toHaveURL(/q=useMemo/);
    await expect(page.getByRole('link', { name: /\[ useMemo \]/ })).toBeVisible();
  });

  test('Concept Detail renders TL;DR, Study Guide callouts, TOC, CodeBlock, and Gotchas', async ({ page }) => {
    await page.goto('/concepts/react-use-effect');
    await expect(page.getByRole('heading', { name: /useEffect/i })).toBeVisible();
    await expect(page.getByText('[ TL;DR // INTI CEPAT ]')).toBeVisible();
    await expect(page.getByText('[ ON THIS PAGE ]')).toBeVisible();
    await expect(page.getByText('[ Yang Akan Anda Ingat ]')).toBeVisible();
    await expect(page.getByText('[ DEEP DIVE ]')).toBeVisible();
    await expect(page.getByText('[ RECAP // RANGKUMAN INTI ]')).toBeVisible();
    await expect(page.getByText('[ GOTCHAS // JEBAKAN UMUM ]')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Copy' }).first()).toBeVisible();
  });

  test('Authenticated user can create and delete a concept', async ({ page }) => {
    const title = `usePlaywright${Date.now()}`;

    await page.goto('/login');
    await page.getByRole('button', { name: 'Masuk' }).click();
    await expect(page).toHaveURL('/');

    await page.goto('/concepts/new');
    await page.getByLabel('Judul Konsep').fill(title);
    await page.getByLabel('Ringkasan TL;DR (1-2 kalimat)').fill('Hook simulasi untuk test E2E create/delete.');
    await page.getByRole('button', { name: 'Simpan Konsep' }).click();

    await expect(page.getByRole('heading', { name: new RegExp(title) })).toBeVisible();
    await page.getByRole('button', { name: 'Hapus' }).click();
    await expect(page).toHaveURL('/concepts');
  });

  test('Review session supports Space shortcut to reveal answer', async ({ page }) => {
    await page.goto('/review');
    await expect(page.getByRole('heading', { name: /Active Recall/i })).toBeVisible();

    const flipBtn = page.getByRole('button', { name: /Lihat Jawaban/i });
    await expect(flipBtn).toBeVisible();
    await page.keyboard.press('Space');

    await expect(page.getByText('[ JAWABAN ]')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Good [3]' })).toBeVisible();
  });

  test('Mobile viewport (390x844) renders drawer menu cleanly', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const menuBtn = page.getByRole('button', { name: 'Open menu' });
    await expect(menuBtn).toBeVisible();
    await menuBtn.click();

    await page.getByRole('link', { name: 'Topics' }).click();
    await expect(page).toHaveURL('/topics');
    await expect(page.getByRole('heading', { name: /Topics/i })).toBeVisible();
  });
});
