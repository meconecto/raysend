import { test, expect } from './fixtures'

test('home page loads', async ({ page }) => {
  await page.goto('http://localhost:3000/')
  await expect(
    page.getByText('De tu pantalla a la suya, sin escalas'),
  ).toBeVisible()
})
