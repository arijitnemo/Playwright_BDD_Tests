import { createBdd } from 'playwright-bdd';
import { PlaywrightSitePage } from '../pages/PlaywrightSitePage';
import { SearchModalPage } from '../pages/SearchModalPage';

const { Given, When, Then } = createBdd();

Given('I am on the Playwright homepage', async ({ page }) => {
  await new PlaywrightSitePage(page).goto();
});

Then('the page title should contain {string}', async ({ page }, text: string) => {
  await new PlaywrightSitePage(page).expectTitleContains(text);
});

Then('the hero heading should be visible', async ({ page }) => {
  await new PlaywrightSitePage(page).expectHeroHeadingVisible();
});

Then('the hero heading should contain {string}', async ({ page }, text: string) => {
  await new PlaywrightSitePage(page).expectHeroHeadingContains(text);
});

Then('the {string} link should be visible', async ({ page }, name: string) => {
  await new PlaywrightSitePage(page).expectLinkVisible(name);
});

When('I click on the {string} link', async ({ page }, name: string) => {
  await new PlaywrightSitePage(page).clickLink(name);
});

Then('the URL should contain {string}', async ({ page }, path: string) => {
  await new PlaywrightSitePage(page).expectUrlContains(path);
});

Then('the {string} heading should be visible', async ({ page }, name: string) => {
  await new PlaywrightSitePage(page).expectHeadingVisible(name);
});

When('I click on the {string} navigation link', async ({ page }, name: string) => {
  await new PlaywrightSitePage(page).clickNavigationLink(name);
});

When('I open the search modal', async ({ page }) => {
  await new SearchModalPage(page).openSearchModal();
});

When('I search for {string}', async ({ page }, text: string) => {
  await new SearchModalPage(page).searchFor(text);
});

Then('search results should be displayed', async ({ page }) => {
  await new SearchModalPage(page).expectSearchResultsVisible();
});

When('I select the first search result', async ({ page }) => {
  await new SearchModalPage(page).selectFirstSearchResult();
});

When('I click the color mode toggle button', async ({ page }) => {
  await new PlaywrightSitePage(page).clickColorModeToggle();
});

Then('the site theme should change', async ({ page }) => {
  await new PlaywrightSitePage(page).expectDarkThemeActive();
});
