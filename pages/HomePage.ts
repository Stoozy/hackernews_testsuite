import { Page, Locator } from "@playwright/test";
import { Post } from "../model/Post";

export class HomePage {
  // readonly page: Page;
  readonly login: Locator;
  readonly submit: Locator;
  readonly jobs: Locator;

  constructor(private page: Page) {
    this.page = page;

    this.login = page.getByRole("link", { name: "login" });
    this.jobs = page.getByRole("link", { name: "jobs" });
    this.submit = page.getByRole("link", { name: "submit" });
  }

  async navigateToLoginPage() {
    await this.login.click();
  }

  async navigateToJobsPage() {
    await this.jobs.click();
  }

  async navigateToSubmitPage() {
    await this.submit.click();
  }

  async getPosts(): Promise<Post[]> {
    const postElements = await this.page.locator(".submission").all();

    let posts = [];

    for (const postElement of postElements) {
      await postElement.scrollIntoViewIfNeeded();

      const title = await postElement.locator(".titleline").textContent();

      let subline = postElement.locator("xpath=following-sibling::*[1]");

      await subline.first().scrollIntoViewIfNeeded();

      const score = await subline
        .locator('xpath=.//span[@class="score"]')
        .textContent({timeout: 500}).catch(() => "");
      const author = await subline.locator(".hnuser").textContent({timeout: 500}).catch(() => "");

      posts.push({
        title: title || "",
        points: score || "",
        author: author || "",
      });
    }

    return posts;
  }
}
