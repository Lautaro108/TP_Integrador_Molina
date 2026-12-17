import { Locator, Page } from "@playwright/test";

export type SocialNetwork = "x" | "facebook" | "linkedin";

export class SauceFooter {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Devuelve el Locator del enlace de la red indicada
  socialLink(network: SocialNetwork): Locator {
    return this.page.locator(`[data-test="social-${network}"]`);
  }

  async getSocialHref(network: SocialNetwork): Promise<string | null> {
    return this.socialLink(network).getAttribute("href");
  }

  async getSocialTarget(network: SocialNetwork): Promise<string | null> {
    return this.socialLink(network).getAttribute("target");
  }
}