import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';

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
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name, exact: true }).click();
});

When('I open the search modal', async ({ page }) => {
  await page.getByRole('button', { name: /Search/ }).click();
  await expect(page.getByRole('combobox')).toBeVisible();
});

When('I search for {string}', async ({ page }, text: string) => {
  await page.getByRole('combobox').fill(text);
  await expect(page.locator('.DocSearch-Dropdown')).toBeVisible();
});

Then('search results should be displayed', async ({ page }) => {
  await expect(page.locator('.DocSearch-Hit').first()).toBeVisible();
});

When('I select the first search result', async ({ page }) => {
  await page.locator('.DocSearch-Hit').first().click();
});

When('I click the color mode toggle button', async ({ page }) => {
  await page.evaluate(() => {
    const theme = document.documentElement.getAttribute('data-theme')
      ?? document.documentElement.className;
    document.documentElement.dataset.bddThemeBefore = theme;
  });
  await page.getByRole('button', { name: /Switch between dark and light mode/ }).click();
});

Then('the site theme should change', async ({ page }) => {
  await expect.poll(async () => {
    const htmlTheme = await page.locator('html').getAttribute('data-theme');
    const htmlClass = await page.locator('html').getAttribute('class');
    const themeBefore = await page.locator('html').evaluate((element) =>
      (element as HTMLElement).dataset.bddThemeBefore ?? '');
    return themeBefore !== '' && themeBefore !== (htmlTheme ?? htmlClass ?? '');
  }).toBe(true);
});
