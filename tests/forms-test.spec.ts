import { test, expect } from '@playwright/test';

test('Zaawansowana walidacja formularza', async ({ page }) => {
  // 1. Nawigacja
  await page.goto('https://demo.playwright.dev/todomvc'); 

  // 2. Przykład asercji miękkiej
  // Sprawdzamy kilka cech strony bez przerywania testu
  await expect.soft(page).toHaveTitle(/TodoMVC/);
  await expect.soft(page.getByRole('heading')).toHaveText('todos');

  // 3. Obsługa interakcji (Checkbox i Edycja)
  const input = page.getByPlaceholder('What needs to be done?');
  await input.fill('Zadanie do edycji');
  await input.press('Enter');

  const todoItem = page.getByTestId('todo-item').filter({ hasText: 'Zadanie do edycji' });
  
  // Edycja przez dwukrotne kliknięcie (dblclick)
  await todoItem.dblclick();
  const editInput = todoItem.locator('.edit');
  await editInput.fill('Zadanie poprawione');
  await editInput.press('Enter');

  // 4. Sprawdzenie wyniku
  // Uwaga: `todoItem` filtruje po starym tekście, więc po edycji już nic nie znajduje.
  // Dlatego sprawdzamy element listy po pozycji (to jedyne zadanie na liście).
  const editedItem = page.getByTestId('todo-item').first();
  await expect(editedItem).toHaveText('Nieistniejace zadanie'); // Celowo błędna asercja – do analizy w Trace Viewer
});
