export const ERRORS = {
  YOUTUBE_TAB_OPEN_FAILED: "Failed to activate or open a YouTube tab",
  YOUTUBE_TAB_INSPECT_FAILED: "Failed to inspect the activated YouTube tab",
  CONTENT_SCRIPT_CHECK_FAILED:
    "Failed to check whether the YouTube content script is ready",
  ACTIVE_TAB_NOT_FOUND: "No active tab was found",
  CONTENT_SCRIPT_MESSAGE_FAILED:
    "Failed to send a message to the content script",
  TOGGLE_STORAGE_FAILED: "Failed to access stored toggle settings",
  YOUTUBE_TAB_RELOAD_FAILED: "Failed to reload the active YouTube tab",
} as const;

export type ErrorsKey = keyof typeof ERRORS;
