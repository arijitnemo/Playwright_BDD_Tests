import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { healLocator } from '../utils/aiSelfHeal';

const { Given, When, Then } = createBdd();

Given('I am on the Playwright homepage', async ({ page }) => {
  await page.goto('/');
});

Then('the page title should contain {string}', async ({ page }, text: string) => {
  await expect(page).toHaveTitle(new RegExp(text));
});

Then('the hero heading should be visible', async ({ page }) => {
  await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
});

Then('the hero heading should contain {string}', async ({ page }, text: string) => {
  await expect(page.getByRole('heading', { level: 1 }).first()).toContainText(text);
});

Then('the {string} link should be visible', async ({ page }, name: string) => {
  await expect(page.getByRole('link', { name, exact: true }).first()).toBeVisible();
});

When('I click on the {string} link', async ({ page }, name: string) => {
  await page.getByRole('link', { name, exact: true }).first().click();
});

Then('the URL should contain {string}', async ({ page }, path: string) => {
  await expect(page).toHaveURL(new RegExp(path.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
});

Then('the {string} heading should be visible', async ({ page }, name: string) => {
  await expect(page.getByRole('heading', { name, exact: true }).first()).toBeVisible();
});

When('I click on the {string} navigation link', async ({ page }, name: string) => {
  const navLink = await healLocator(
    page,
    page.getByRole('navigation', { name: 'Master' }).getByRole('link', { name, exact: true }),
    `the "${name}" link inside the top navigation bar`
  );
  await navLink.click();
});

When('I open the search modal', async ({ page }) => {
  const searchBtn = await healLocator(
    page,
    page.getByRole('button', { name: /Search/ }),
    'the Search button in the top navigation bar'
  );
  await searchBtn.click();

  const searchInput = await healLocator(
    page,
    page.getByRole('combobox'),
    'the search text input inside the opened Search modal'
  );
  await expect(searchInput).toBeVisible();
});

When('I search for {string}', async ({ page }, text: string) => {
  const searchInput = await healLocator(
    page,
    page.getByRole('combobox'),
    'the search text input inside the opened Search modal'
  );
  await searchInput.fill(text);

  const dropdown = await healLocator(
    page,
    page.locator('.DocSearch-Dropdown'),
    'the search results dropdown inside the Search modal'
  );
  await expect(dropdown).toBeVisible();
});

Then('search results should be displayed', async ({ page }) => {
  const firstHit = await healLocator(
    page,
    page.locator('.DocSearch-Hit').first(),
    'the first search result item in the search dropdown'
  );
  await expect(firstHit).toBeVisible();
});

When('I select the first search result', async ({ page }) => {
  const firstHit = await healLocator(
    page,
    page.locator('.DocSearch-Hit').first(),
    'the first search result item in the search dropdown'
  );
  await firstHit.click();
});

When('I click the color mode toggle button', async ({ page }) => {
  const toggleBtn = page.getByRole('button', { name: /Switch between dark and light mode/ });
  await toggleBtn.click();

  if ((await toggleBtn.getAttribute('title')) === 'light mode') {
    await toggleBtn.click();
  }
});

Then('the site theme should change', async ({ page }) => {
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(
    page.getByRole('button', { name: /currently dark mode/i })
  ).toBeVisible();
});