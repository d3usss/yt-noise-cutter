import { EVENTS } from "../consts/events";

/**
 * Activate the first inactive YouTube tab found in the browser.
 * If no inactive YouTube tab is found, return event.
 */
export async function activateYouTubeTab() {
  const tabs = await browser.tabs.query({
    url: "https://www.youtube.com/*",
  });

  const tab = tabs.find((tab) => !tab.active);

  if (!tab?.id || !tab?.windowId) {
    return { type: EVENTS.NO_INACTIVE_YOUTUBE_TAB };
  }

  await browser.tabs.update(tab.id, { active: true });
  await browser.windows.update(tab.windowId, { focused: true });
}

/**
 * Open YouTube in a new tab when the "Open YouTube" button is clicked.
 */
export function openYouTube() {
  browser.tabs.create({ url: "https://www.youtube.com/" });
}
