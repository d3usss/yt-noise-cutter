import { EVENTS } from "../consts/events";
import { YT_SELECTORS_SINGLE, YT_SELECTORS_ALL } from "../consts/selectors";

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
  let shortsFeedsUpdateScheduled = false;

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

  const shortsFeedsObserver = new MutationObserver(() => {
    if (hideShortsFeeds && !shortsFeedsUpdateScheduled) {
      shortsFeedsUpdateScheduled = true;
      requestAnimationFrame(() => {
        shortsFeedsUpdateScheduled = false;
        applyShortsFeedsVisibility();
      });
    }
  });

  shortsFeedsObserver.observe(document.documentElement, {
    childList: true,
    subtree: true,
  });

  /**
   * Handles extension messages, responds to readiness checks, and applies toggle value.
   */
  browser.runtime.onMessage.addListener((payload, _sender, sendResponse) => {
    if (payload.type === EVENTS.PING) {
      sendResponse({ type: EVENTS.CONTENT_SCRIPT_READY });
      return false;
    }

    /**
     * Applies the message's visibility setting to elements matching the selector.
     *
     * @param selector - CSS selector for the page element to show or hide.
     */
    const toggleElementVisibility = (selector: string) => {
      if (typeof payload.value !== "boolean") {
        return;
      }

      const elements = document.querySelectorAll<HTMLElement>(selector);
      if (elements.length === 0) {
        console.warn(`No elements found for selector: ${selector}`);
        return;
      }

      elements.forEach((element) => {
        if (payload.value) {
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
    };

    switch (payload.type) {
      case EVENTS.SHORTS_LINK_TOGGLE:
        console.log("Received SHORTS_LINK_TOGGLE message:", payload);
        toggleElementVisibility(YT_SELECTORS_SINGLE.SHORTS_LINK);
        break;
      case EVENTS.RIGHT_SIDEBAR_TOGGLE:
        console.log("Received RIGHT_SIDEBAR_TOGGLE message:", payload);
        toggleElementVisibility(YT_SELECTORS_SINGLE.RIGHT_SIDEBAR);
        break;
      case EVENTS.COMMENTS_TOGGLE:
        console.log("Received COMMENTS_TOGGLE message:", payload);
        toggleElementVisibility(YT_SELECTORS_SINGLE.COMMENTS);
        break;
      case EVENTS.USER_COMMENTS_TOGGLE:
        console.log("Received USER_COMMENTS_TOGGLE message:", payload);
        toggleElementVisibility(YT_SELECTORS_SINGLE.USER_COMMENTS);
        break;
      case EVENTS.SHORTS_FEEDS_TOGGLE:
        console.log("Received SHORTS_FEEDS_TOGGLE message:", payload);
        if (typeof payload.value === "boolean") {
          hideShortsFeeds = payload.value;
          applyShortsFeedsVisibility();
        }
        break;
    }
  });
})();
