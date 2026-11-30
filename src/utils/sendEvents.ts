import { webExtensionAdapter } from "@core/browser/webExtensionAdapter";

import { EVENTS } from "@consts/events";
import { saveToggleToStorage } from "@utils/browserStorage";
import { handleError } from "@utils/handleError";

export async function sendToggleMessage(
  eventType:
    | typeof EVENTS.SHORTS_LINK_TOGGLE
    | typeof EVENTS.SHORTS_FEEDS_TOGGLE
    | typeof EVENTS.RIGHT_SIDEBAR_TOGGLE
    | typeof EVENTS.COMMENTS_TOGGLE
    | typeof EVENTS.USER_COMMENTS_TOGGLE,
  value: boolean,
) {
  try {
    const tabId = await getActiveTabId();
    if (tabId === undefined) {
      handleError({
        key: "ACTIVE_TAB_NOT_FOUND",
        extra: { eventType },
      });
      return;
    }

    await webExtensionAdapter.sendMessage(tabId, {
      type: eventType,
      value,
    });
  } catch (error) {
    handleError({
      key: "CONTENT_SCRIPT_MESSAGE_FAILED",
      err: error,
      extra: { eventType },
    });
    return;
  }

  try {
    await saveToggleToStorage(eventType, value);
  } catch (error) {
    handleError({
      key: "TOGGLE_STORAGE_FAILED",
      err: error,
      extra: { eventType, operation: "write" },
    });
  }
}

async function getActiveTabId() {
  const [tab] = await webExtensionAdapter.queryTabs({
    active: true,
    currentWindow: true,
  });

  return tab?.id;
}
