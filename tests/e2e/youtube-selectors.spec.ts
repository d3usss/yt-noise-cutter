import { errors, expect, test, type Page } from "@playwright/test";

import {
  YT_SELECTORS_ALL,
  YT_SELECTORS_SINGLE,
} from "../../src/consts/selectors";

const HOME_URL = "https://www.youtube.com/";
const SHORTS_SEARCH_URL = "https://www.youtube.com/results?search_query=shorts";
const VIDEO_URL = "https://www.youtube.com/watch?v=aqz-KE-bpKQ";

async function openYouTubePage(page: Page, url: string) {
  const response = await page.goto(url, { waitUntil: "domcontentloaded" });

  expect(
    response,
    `Expected YouTube to return a document for ${url}`,
  ).not.toBeNull();
  expect(
    response?.ok(),
    `YouTube returned HTTP ${response?.status()} for ${url}`,
  ).toBe(true);
  expect(new URL(page.url()).hostname).toBe("www.youtube.com");

  const rejectCookies = page.getByRole("button", {
    name: "Reject all",
    exact: true,
  });
  try {
    await rejectCookies.waitFor({ state: "visible", timeout: 5_000 });
  } catch (error) {
    if (!(error instanceof errors.TimeoutError)) {
      throw error;
    }
  }
  if (await rejectCookies.isVisible()) {
    await rejectCookies.click();
    await expect(page.getByRole("dialog")).toHaveCount(0);
  }
}

test("[Shorts navigation] selector exists on YouTube home", async ({
  page,
}) => {
  await openYouTubePage(page, HOME_URL);

  await expect(
    page.locator(YT_SELECTORS_SINGLE.SHORTS_LINK).first(),
  ).toBeAttached();
});

test("[Shorts feeds] selector matches Shorts results", async ({ page }) => {
  await openYouTubePage(page, SHORTS_SEARCH_URL);

  const shortsFeeds = page.locator(YT_SELECTORS_ALL.SHORTS_FEEDS);
  await expect(shortsFeeds.first()).toBeAttached();
  await expect(
    shortsFeeds.first().locator("ytm-shorts-lockup-view-model").first(),
  ).toBeAttached();
});

test("[Right sidebar] selector exists on a video page", async ({ page }) => {
  await openYouTubePage(page, VIDEO_URL);

  await expect(
    page.locator(YT_SELECTORS_SINGLE.RIGHT_SIDEBAR).first(),
  ).toBeAttached();
});

test("[Comments section] selector exists on a video page", async ({ page }) => {
  await openYouTubePage(page, VIDEO_URL);

  await expect(
    page.locator(YT_SELECTORS_SINGLE.COMMENTS).first(),
  ).toBeAttached();
});

test("[User comments] selector exists inside the comments section", async ({
  page,
}) => {
  await openYouTubePage(page, VIDEO_URL);

  await expect(
    page.locator(YT_SELECTORS_SINGLE.COMMENTS).first(),
  ).toBeAttached();
  await page
    .locator(YT_SELECTORS_SINGLE.COMMENTS)
    .first()
    .scrollIntoViewIfNeeded();
  await expect(
    page.locator(YT_SELECTORS_SINGLE.USER_COMMENTS).first(),
  ).toBeAttached();
});
