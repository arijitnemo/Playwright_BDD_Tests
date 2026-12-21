import { expect, Locator, Page } from '@playwright/test';
import { healLocator } from '../utils/aiSelfHeal';

/**
 * Page object for the Playwright official website (`https://playwright.dev`).
 */
export class PlaywrightSitePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  get heroHeading(): Locator {
    return this.page.getByRole('heading', { level: 1 }).first();
  }

  get colorModeToggleButton(): Locator {
    return this.page.getByRole('button', { name: /Switch between dark and light mode/ });
  }

  get darkModeToggleButton(): Locator {
    return this.page.getByRole('button', { name: /currently dark mode/i });
  }

  get htmlRoot(): Locator {
    return this.page.locator('html');
  }

  linkByName(name: string): Locator {
    return this.page.getByRole('link', { name, exact: true }).first();
  }

  headingByName(name: string): Locator {
    return this.page.getByRole('heading', { name, exact: true }).first();
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  async expectTitleContains(text: string): Promise<void> {
    await expect(this.page).toHaveTitle(new RegExp(text));
  }

  async expectHeroHeadingVisible(): Promise<void> {
    await expect(this.heroHeading).toBeVisible();
  }

  async expectHeroHeadingContains(text: string): Promise<void> {
    await expect(this.heroHeading).toContainText(text);
  }

  async expectLinkVisible(name: string): Promise<void> {
    await expect(this.linkByName(name)).toBeVisible();
  }

  async clickLink(name: string): Promise<void> {
    await this.linkByName(name).click();
  }

  async expectUrlContains(path: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(path.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  }

  async expectHeadingVisible(name: string): Promise<void> {
    await expect(this.headingByName(name)).toBeVisible();
  }

  async clickNavigationLink(name: string): Promise<void> {
    const navLink = await healLocator(
      this.page,
      this.page.getByRole('navigation', { name: 'Master' }).getByRole('link', { name, exact: true }),
      `the "${name}" link inside the top navigation bar`
    );
    await navLink.click();
  }

  async clickColorModeToggle(): Promise<void> {
    const toggleBtn = this.colorModeToggleButton;
    await toggleBtn.click();

    if ((await toggleBtn.getAttribute('title')) === 'light mode') {
      await toggleBtn.click();
    }
  }

  async expectDarkThemeActive(): Promise<void> {
    await expect(this.htmlRoot).toHaveAttribute('data-theme', 'dark');
    await expect(this.darkModeToggleButton).toBeVisible();
  }
}
