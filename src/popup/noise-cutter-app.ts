import { EVENTS } from "../consts/events";
import { SELECTORS } from "../consts/selectors";
import { openYouTube, watchForYouTubeTab } from "../utils/youtube";

/**
 * Start the noise cutter by showing the content
 * and hiding the plugin inactive message.
 */
function startNoiseCutter() {
  const pluginInactive = document.querySelector(SELECTORS.PLUGIN_INACTIVE);
  const content = document.querySelector(SELECTORS.CONTENT);

  if (pluginInactive) {
    pluginInactive.classList.add("hidden");
  }

  if (content) {
    content.classList.remove("hidden");
  }
}

/**
 * Open YouTube in a new tab when the "Open YouTube"
 * button is clicked.
 */
function openYouTubeHandler() {
  document
    .querySelector(SELECTORS.OPEN_YOUTUBE_BUTTON)
    ?.addEventListener("click", openYouTube);
}

/**
 * Check if the content script is loaded in the current
 * tab and start the noise cutter if it is.
 * If not listen for button click to open YouTube in a new tab.
 */
export async function init() {
  watchForYouTubeTab(startNoiseCutter);

  const [tab] = await browser.tabs.query({
    active: true,
    currentWindow: true,
  });

  try {
    if (!tab.id) {
      // TODO: Handle better errors.
      throw new Error("No active tab found");
    }

    const response = await browser.tabs.sendMessage(tab.id, {
      type: EVENTS.PING,
    });

    if (response?.type === EVENTS.CONTENT_SCRIPT_READY) {
      startNoiseCutter();
    }
  } catch (error) {
    openYouTubeHandler();
  }
}
