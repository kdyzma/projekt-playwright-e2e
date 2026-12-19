import { test, expect } from '@playwright/test';

test('użytkownik może dodać zadanie do listy', async ({ page }) => {
  // 1. Otwarcie strony
  await page.goto('https://demo.playwright.dev/todomvc');

  // 2. Znalezienie inputa i wpisanie zadania
  const todoInput = page.getByPlaceholder('What needs to be done?');
  await todoInput.fill('Kupić kawę');
  await todoInput.press('Enter');

  // 3. ASERCJA: Sprawdzenie, czy zadanie pojawiło się na liście
  // To najważniejszy moment - sprawdzamy czy rzeczywistość zgadza się z planem
  await expect(page.getByTestId('todo-title')).toHaveText(['Kupić kawę']);

  // 4. Interakcja: Kliknięcie w checkbox
  await page.getByRole('checkbox', { name: 'Toggle Todo' }).check();

  // 5. ASERCJA: Sprawdzenie, czy element otrzymał klasę 'completed'
  const completedItem = page.locator('.completed');
  await expect(completedItem).toBeVisible();
});
