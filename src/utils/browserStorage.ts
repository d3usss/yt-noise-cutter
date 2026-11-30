import { webExtensionAdapter } from "@core/browser/webExtensionAdapter";

import { EVENTS } from "@consts/events";
import { STORAGE_KEYS } from "@consts/storageKeys";

type ToggleEvent =
  | typeof EVENTS.SHORTS_LINK_TOGGLE
  | typeof EVENTS.SHORTS_FEEDS_TOGGLE
  | typeof EVENTS.RIGHT_SIDEBAR_TOGGLE
  | typeof EVENTS.COMMENTS_TOGGLE
  | typeof EVENTS.USER_COMMENTS_TOGGLE;

const eventStorageKeys: Record<ToggleEvent, string> = {
  [EVENTS.SHORTS_LINK_TOGGLE]: STORAGE_KEYS.SHORTS_LINK,
  [EVENTS.SHORTS_FEEDS_TOGGLE]: STORAGE_KEYS.SHORTS_FEEDS,
  [EVENTS.RIGHT_SIDEBAR_TOGGLE]: STORAGE_KEYS.RIGHT_SIDEBAR,
  [EVENTS.COMMENTS_TOGGLE]: STORAGE_KEYS.COMMENTS,
  [EVENTS.USER_COMMENTS_TOGGLE]: STORAGE_KEYS.USER_COMMENTS,
};

export function saveToggleToStorage(
  event: ToggleEvent,
  value: boolean,
): Promise<void> {
  return webExtensionAdapter.setStorage({
    [eventStorageKeys[event]]: value,
  });
}

export async function getToggleFromStorage(
  event: ToggleEvent,
): Promise<boolean> {
  const key = eventStorageKeys[event];
  const storedValue = (await webExtensionAdapter.getStorage(key))[key];

  return storedValue === true || storedValue === "true";
}

export async function resetToggleValuesInStorage(): Promise<void> {
  const keys = [...new Set(Object.values(eventStorageKeys))];
  const storedValues = await webExtensionAdapter.getStorage(keys);
  const valuesToReset = Object.fromEntries(
    keys
      .filter((key) => storedValues[key] !== undefined)
      .map((key) => [key, false]),
  );

  if (Object.keys(valuesToReset).length > 0) {
    await webExtensionAdapter.setStorage(valuesToReset);
  }
}
