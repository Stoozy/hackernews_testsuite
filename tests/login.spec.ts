import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { Globals } from "../util/globals";

test("login", async ({ page }) => {
  await page.goto(Globals.URL);

  const homePage = new HomePage(page);
  await homePage.navigateToLoginPage();

  const header = page.getByRole("link", { name: "Hacker News" });
  await expect(header).toHaveCount(0);

  const usernameInput = await page
    .locator("form")
    .filter({ hasText: "username:password: login" })
    .locator('input[name="acct"]');
  const passwordInput = await page
    .locator("form")
    .filter({ hasText: "username:password: login" })
    .locator('input[name="pw"]');

  const loginButton = await page.getByRole("button", { name: "login" });

  await usernameInput.fill(Globals.USER);
  await passwordInput.fill(Globals.PASS);
  await loginButton.click();

  // check that the header is now visible after login
  await expect(header).toHaveCount(1);

  // check logout option is there after login
  const logout = await page.getByRole("link", { name: "logout" });
  await expect(logout).toHaveCount(1);

  // make sure the user is logged in by checking the user link
  const user = await page.getByRole("link", { name: Globals.USER });
  await expect(user).toHaveCount(1);


  // logout
  await logout.click();

  // check that the user is logged out by verifying the user link is no longer visible
  await expect(user).toHaveCount(0);

});
