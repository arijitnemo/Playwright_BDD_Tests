import { expect, Locator, Page } from '@playwright/test';
import { healLocator } from '../utils/aiSelfHeal';

/**
 * Page object for the DocSearch modal on the Playwright website.
 */
export class SearchModalPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  private async getSearchButton(): Promise<Locator> {
    return healLocator(
      this.page,
      this.page.getByRole('button', { name: /Search/ }),
      'the Search button in the top navigation bar'
    );
  }

  private async getSearchInput(): Promise<Locator> {
    return healLocator(
      this.page,
      this.page.getByRole('combobox'),
      'the search text input inside the opened Search modal'
    );
  }

  private async getDropdown(): Promise<Locator> {
    return healLocator(
      this.page,
      this.page.locator('.DocSearch-Dropdown'),
      'the search results dropdown inside the Search modal'
    );
  }

  private async getFirstHit(): Promise<Locator> {
    return healLocator(
      this.page,
      this.page.locator('.DocSearch-Hit').first(),
      'the first search result item in the search dropdown'
    );
  }

  async openSearchModal(): Promise<void> {
    const searchBtn = await this.getSearchButton();
    await searchBtn.click();

    const searchInput = await this.getSearchInput();
    await expect(searchInput).toBeVisible();
  }

  async searchFor(text: string): Promise<void> {
    const searchInput = await this.getSearchInput();
    await searchInput.fill(text);

    const dropdown = await this.getDropdown();
    await expect(dropdown).toBeVisible();
  }

  async expectSearchResultsVisible(): Promise<void> {
    const firstHit = await this.getFirstHit();
    await expect(firstHit).toBeVisible();
  }

  async selectFirstSearchResult(): Promise<void> {
    const firstHit = await this.getFirstHit();
    await firstHit.click();
  }
}
