import { test, expect } from '@playwright/test';

test.describe('Zadanie domowe - filtry listy Todo', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
  });

  test('powinien dodać 5 zadań i pokazać przyciski filtrów', async ({ page }) => {
    const todoInput = page.getByPlaceholder('What needs to be done?');
    const zadania = ['Zadanie 1', 'Zadanie 2', 'Zadanie 3', 'Zadanie 4', 'Zadanie 5'];

    // test.step grupuje akcje - w Trace Viewerze widać je jako nazwane kroki
    await test.step('Dodanie 5 zadań', async () => {
      for (const zadanie of zadania) {
        await todoInput.fill(zadanie);
        await todoInput.press('Enter');
      }
      await expect(page.getByTestId('todo-title')).toHaveCount(5);
    });

    await test.step('Sprawdzenie widoczności filtrów (asercje miękkie)', async () => {
      // Filtry w TodoMVC to linki; exact: true dopasowuje dokładnie nazwę
      // Asercje miękkie: jeśli jedna nie przejdzie, kolejne i tak się wykonają
      await expect.soft(page.getByRole('link', { name: 'All', exact: true })).toBeVisible();
      await expect.soft(page.getByRole('link', { name: 'Active', exact: true })).toBeVisible();
      await expect.soft(page.getByRole('link', { name: 'Completed', exact: true })).toBeVisible();
    });
  });
});
