import { webExtensionAdapter } from "@core/browser/webExtensionAdapter";

import { EVENTS } from "@consts/events";
import { YT_SELECTORS_SINGLE, YT_SELECTORS_ALL } from "@consts/selectors";
import { getToggleFromStorage } from "@utils/browserStorage";
import { handleError } from "@utils/handleError";

type ToggleEvent =
  | typeof EVENTS.SHORTS_LINK_TOGGLE
  | typeof EVENTS.SHORTS_FEEDS_TOGGLE
  | typeof EVENTS.RIGHT_SIDEBAR_TOGGLE
  | typeof EVENTS.COMMENTS_TOGGLE
  | typeof EVENTS.USER_COMMENTS_TOGGLE;

(function () {
  /**
   * Check and set a global guard variable to
   * ensure that if this content script is injected into a page again,
   * it returns (and does nothing).
   */
  if (window.hasRun) {
    return;
  }
  window.hasRun = true;

  const previousDisplayValues = new WeakMap<
    HTMLElement,
    { value: string; priority: string }
  >();
  let hideShortsFeeds = false;
  const toggleValues = new Map<ToggleEvent, boolean>();
  let visibilityUpdateScheduled = false;

  /**
   * Applies the current Shorts feed visibility setting to every matching element.
   */
  function applyShortsFeedsVisibility() {
    document
      .querySelectorAll<HTMLElement>(YT_SELECTORS_ALL.SHORTS_FEEDS)
      .forEach((element) => {
        element.style.display = hideShortsFeeds ? "none" : "";
      });
  }

  function applyToggleVisibility(selector: string, value: boolean) {
    const elements = document.querySelectorAll<HTMLElement>(selector);
    elements.forEach((element) => {
      if (value) {
        if (!previousDisplayValues.has(element)) {
          previousDisplayValues.set(element, {
            value: element.style.getPropertyValue("display"),
            priority: element.style.getPropertyPriority("display"),
          });
        }
        element.style.setProperty("display", "none", "important");
        return;
      }

      const previousDisplay = previousDisplayValues.get(element);
      if (previousDisplay) {
        if (previousDisplay.value) {
          element.style.setProperty(
            "display",
            previousDisplay.value,
            previousDisplay.priority,
          );
        } else {
          element.style.removeProperty("display");
        }
        previousDisplayValues.delete(element);
      }
    });
  }

  function applyToggle(event: ToggleEvent, value: boolean) {
    toggleValues.set(event, value);

    switch (event) {
      case EVENTS.SHORTS_LINK_TOGGLE:
        applyToggleVisibility(YT_SELECTORS_SINGLE.SHORTS_LINK, value);
        break;
      case EVENTS.RIGHT_SIDEBAR_TOGGLE:
        applyToggleVisibility(YT_SELECTORS_SINGLE.RIGHT_SIDEBAR, value);
        break;
      case EVENTS.COMMENTS_TOGGLE:
        applyToggleVisibility(YT_SELECTORS_SINGLE.COMMENTS, value);
        break;
      case EVENTS.USER_COMMENTS_TOGGLE:
        applyToggleVisibility(YT_SELECTORS_SINGLE.USER_COMMENTS, value);
        break;
      case EVENTS.SHORTS_FEEDS_TOGGLE:
        hideShortsFeeds = value;
        applyShortsFeedsVisibility();
        break;
    }
  }

  function applyActiveToggles() {
    for (const [event, value] of toggleValues) {
      if (value) {
        applyToggle(event, value);
      }
    }
  }

  const visibilityObserver = new MutationObserver(() => {
    if (
      !visibilityUpdateScheduled &&
      [...toggleValues.values()].some(Boolean)
    ) {
      visibilityUpdateScheduled = true;
      requestAnimationFrame(() => {
        visibilityUpdateScheduled = false;
        applyActiveToggles();
      });
    }
  });

  visibilityObserver.observe(document.documentElement, {
    childList: true,
    subtree: true,
  });

  async function restoreToggleSettings() {
    try {
      const events: ToggleEvent[] = [
        EVENTS.SHORTS_LINK_TOGGLE,
        EVENTS.SHORTS_FEEDS_TOGGLE,
        EVENTS.RIGHT_SIDEBAR_TOGGLE,
        EVENTS.COMMENTS_TOGGLE,
        EVENTS.USER_COMMENTS_TOGGLE,
      ];
      const values = await Promise.all(
        events.map((event) => getToggleFromStorage(event)),
      );

      events.forEach((event, index) => {
        applyToggle(event, values[index]);
      });
    } catch (error) {
      handleError({
        key: "TOGGLE_STORAGE_FAILED",
        err: error,
        extra: { operation: "read" },
      });
    }
  }

  /**
   * Handles extension messages and responds to readiness checks.
   */
  webExtensionAdapter.onMessage((payload, sendResponse) => {
    if (payload.type === EVENTS.PING) {
      sendResponse({ type: EVENTS.CONTENT_SCRIPT_READY });
      return false;
    }

    if (typeof payload.value !== "boolean") {
      return;
    }

    switch (payload.type) {
      case EVENTS.SHORTS_LINK_TOGGLE:
      case EVENTS.SHORTS_FEEDS_TOGGLE:
      case EVENTS.RIGHT_SIDEBAR_TOGGLE:
      case EVENTS.COMMENTS_TOGGLE:
      case EVENTS.USER_COMMENTS_TOGGLE:
        applyToggle(payload.type, payload.value);
        break;
    }
  });

  void restoreToggleSettings();
})();
