import { test, expect } from '@playwright/test';

test.describe('Lumina Studio - recorrido de un usuario', () => {
  test('desde el inicio llega al login con el botón de la barra', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Bienvenido a Lumina Studio' })).toBeVisible();

    await page.getByRole('link', { name: 'Iniciar sesión' }).click();

    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByRole('heading', { name: 'Iniciar sesión' })).toBeVisible();
  });

  test('sin sesión, entrar al panel de admin redirige al login', async ({ page }) => {
    await page.goto('/admin');

    await expect(page).toHaveURL(/\/login/);
  });

  test('desde el login se puede ir a crear una cuenta', async ({ page }) => {
    await page.goto('/login');

    await page.getByRole('link', { name: 'Registrate' }).click();

    await expect(page).toHaveURL(/\/registro/);
    await expect(page.getByRole('heading', { name: 'Crear cuenta' })).toBeVisible();
  });
});
