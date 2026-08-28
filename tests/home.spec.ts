import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { Globals } from '../util/globals';


test('has title', async ({ page }) => {
  await page.goto(Globals.URL);

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Hacker News/);
});


test('more posts', async ({ page }) => {
  await page.goto(Globals.URL);

  await expect(page.getByText('60.')).toHaveCount(0);
  await expect(page.getByText('30.')).toHaveCount(1);

  await expect(page.getByRole('link', { name: 'More', exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'More', exact: true })).toBeEnabled();

  // click more 
  await page.getByRole('link', { name: 'More', exact: true }).click();

  // after clicking more, there should be 30 more items
  await expect(page.getByText('60.')).toHaveCount(1);
})


test('posts', async ({ page }) => {
  await page.goto(Globals.URL);

  const homePage = new HomePage(page);
  let posts = await homePage.getPosts();

  for(let post of posts){
    console.log(post.title + " | " + post.points + " | by " + post.author);
  }

  expect(posts.length).toBe(30);

  for(let post of posts){
    expect(post.title).toBeTruthy();
  }

})


