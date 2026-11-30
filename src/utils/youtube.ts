import { webExtensionAdapter } from "@core/browser/webExtensionAdapter";

import { handleError } from "@utils/handleError";

/**
 * Activate the first inactive YouTube tab found in the browser.
 * Returns false if no inactive YouTube tab is available.
 */
export async function activateYouTubeTab() {
  const tabs = await webExtensionAdapter.queryTabs({
    url: "https://www.youtube.com/*",
  });

  const tab = tabs.find(
    (tab) => !tab.active && tab.id !== undefined && tab.windowId !== undefined,
  );

  if (!tab || tab.id === undefined || tab.windowId === undefined) {
    return false;
  }

  await webExtensionAdapter.updateTab(tab.id, { active: true });
  await webExtensionAdapter.updateWindow(tab.windowId, { focused: true });
  return true;
}

/**
 * Activate an existing YouTube tab,
 * or open YouTube in a new tab if none exists.
 */
export async function openYouTube() {
  try {
    if (!(await activateYouTubeTab())) {
      await webExtensionAdapter.createTab({ url: "https://www.youtube.com/" });
    }
  } catch (error) {
    handleError({ key: "YOUTUBE_TAB_OPEN_FAILED", err: error });
  }
}

function isYouTubeUrl(url?: string) {
  if (!url) {
    return false;
  }

  return new URL(url).hostname === "www.youtube.com";
}

/**
 * Start the noise cutter when a YouTube tab is detected.
 * @param startNoiseCutter - The function to start the noise cutter app.
 */
export function watchForYouTubeTab(startNoiseCutter: () => void) {
  webExtensionAdapter.onTabUpdated((_tabId, changeInfo, tab) => {
    if (
      tab.active &&
      (changeInfo.url || changeInfo.status === "complete") &&
      isYouTubeUrl(changeInfo.url ?? tab.url)
    ) {
      startNoiseCutter();
    }
  });

  webExtensionAdapter.onTabActivated((tabId) => {
    webExtensionAdapter
      .getTab(tabId)
      .then((tab) => {
        if (isYouTubeUrl(tab.url)) {
          startNoiseCutter();
        }
      })
      .catch((error: unknown) => {
        handleError({
          key: "YOUTUBE_TAB_INSPECT_FAILED",
          err: error,
          extra: { tabId },
        });
      });
  });
}
