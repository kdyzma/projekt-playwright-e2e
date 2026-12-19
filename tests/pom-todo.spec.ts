import { test, expect } from '@playwright/test';
import { TodoPage } from '../pages/TodoPage'; // Importujemy naszą klasę

test('użytkownik może zarządzać listą używając POM', async ({ page }) => {
  // Inicjalizacja klasy strony
  const todoPage = new TodoPage(page);

  // Wykonywanie akcji
  await todoPage.goto();
  await todoPage.addTodo('Kupić mleko');
  await todoPage.addTodo('Nauczyć się wzorca POM');

  // Asercje - nadal zostają w teście, bo to test decyduje co sprawdzamy
  await expect(todoPage.todoItems).toHaveText([
    'Kupić mleko',
    'Nauczyć się wzorca POM'
  ]);

  await todoPage.removeTodo('Kupić mleko');
  await expect(todoPage.todoItems).toHaveText(['Nauczyć się wzorca POM']);
});

test('użytkownik może oznaczyć zadanie jako ukończone używając POM', async ({ page }) => {
  const todoPage = new TodoPage(page);

  await todoPage.goto();
  await todoPage.addTodo('Kupić mleko');
  await todoPage.addTodo('Zrobić zadanie domowe');
  await todoPage.addTodo('Wyprowadzić psa');

  // Akcja: oznaczamy jedno zadanie jako ukończone
  await todoPage.markAsCompleted('Zrobić zadanie domowe');

  // Asercja 1: ukończone zadanie ma zaznaczony checkbox i klasę "completed"
  const completedTodo = page.getByTestId('todo-item').filter({ hasText: 'Zrobić zadanie domowe' });
  await expect(completedTodo.getByRole('checkbox', { name: 'Toggle Todo' })).toBeChecked();
  await expect(completedTodo).toHaveClass(/completed/);

  // Asercja 2: pozostałe zadania nadal są nieukończone
  const activeTodo = page.getByTestId('todo-item').filter({ hasText: 'Kupić mleko' });
  await expect(activeTodo.getByRole('checkbox', { name: 'Toggle Todo' })).not.toBeChecked();

  // Asercja 3: licznik pokazuje 2 pozostałe zadania
  await expect(page.getByTestId('todo-count')).toHaveText('2 items left');

  // Asercja 4: filtr "Completed" pokazuje tylko ukończone zadanie
  await page.getByRole('link', { name: 'Completed', exact: true }).click();
  await expect(todoPage.todoItems).toHaveText(['Zrobić zadanie domowe']);
});
