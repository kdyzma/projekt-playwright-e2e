import { test, expect } from '@playwright/test';

// Grupowanie testów dotyczących tej samej funkcjonalności
test.describe('Funkcjonalność listy Todo - zaawansowane', () => {

  // Ten blok wykona się przed każdym testem w tej grupie
  test.beforeEach(async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
  });

  test('powinien dodać wiele zadań i sprawdzić ich liczbę', async ({ page }) => {
    const todoInput = page.getByPlaceholder('What needs to be done?');
    
    // Dodajemy 3 zadania
    await todoInput.fill('Zadanie 1');
    await todoInput.press('Enter');
    await todoInput.fill('Zadanie 2');
    await todoInput.press('Enter');
    await todoInput.fill('Zadanie 3');
    await todoInput.press('Enter');

    // Sprawdzamy czy na liście są dokładnie 3 elementy
    const items = page.getByTestId('todo-title');
    await expect(items).toHaveCount(3);
  });

  test('powinien odfiltrować ukończone zadania', async ({ page }) => {
    const todoInput = page.getByPlaceholder('What needs to be done?');
    await todoInput.fill('Kupić chleb');
    await todoInput.press('Enter');
    await todoInput.fill('Kupić masło');
    await todoInput.press('Enter');

    // Oznaczamy pierwsze zadanie jako ukończone
    // Używamy .first() aby wybrać pierwszy pasujący element
    await page.getByRole('checkbox', { name: 'Toggle Todo' }).first().check();

    // Klikamy w filtr "Active"
    await page.getByRole('link', { name: 'Active' }).click();

    // Asercja: Na liście powinien być tylko 1 element (ten nieukończony)
    await expect(page.getByTestId('todo-title')).toHaveCount(1);
    await expect(page.getByTestId('todo-title')).toHaveText(['Kupić masło']);
  });
});
