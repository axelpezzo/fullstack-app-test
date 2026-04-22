import { expect, test } from '@playwright/test';

test('course page layout is visible', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('AI Chat')).toBeVisible();
  await expect(page.getByText('Introduzione a React')).toBeVisible({ timeout: 8000 });
});

test('selects a content item and renders it in the viewer', async ({ page }) => {
  await page.goto('/');

  const firstContentButton = page.getByRole('button', { name: /Cos'è JSX/i }).first();
  await expect(firstContentButton).toBeVisible({ timeout: 8000 });

  await firstContentButton.click();

  await expect(page.locator('article h1')).toContainText("Cos'è JSX");
});
