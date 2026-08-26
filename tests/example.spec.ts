import { test, expect } from '@playwright/test';


let url =  "https://hackernews.com"
let title = "Hacker News"

test('has title', async ({ page }) => {
  await page.goto(url);

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Hacker News/);
});


test('posts', async ({ page }) => {
  await page.goto(url);

  let postLocator = "//tr[@class='athing submission']";
  let titleLocator = '.titleline';
  let subtextLocator = "/following-sibling::tr//span[@class='subline']";

  let posts = await page.locator(postLocator).all();

  await expect(posts.length).toBe(30);

  for(let post of posts){
    await expect(post).toBeVisible();

    await expect(post.locator(titleLocator)).toBeVisible();
    await expect(post.locator(subtextLocator)).toBeVisible();

    let title = await post.locator(titleLocator).textContent();
    let subline = await post.locator(subtextLocator).textContent();

    console.log(title)
    console.log(subline)
    // await expect(post).toBeVisible();
    // await expect(post).toBeVisible();
  }

})




test('more link', async ({ page }) => {
  await page.goto(url);

  await expect(page.getByText('60.')).toHaveCount(0);
  await expect(page.getByText('30.')).toHaveCount(1);

  await expect(page.getByRole('link', { name: 'More', exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'More', exact: true })).toBeEnabled();

  // click more 
  await page.getByRole('link', { name: 'More', exact: true }).click();

  // after clicking more, there should be 30 more items
  await expect(page.getByText('60.')).toHaveCount(1);
})


