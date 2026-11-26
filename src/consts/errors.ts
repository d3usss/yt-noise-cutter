export const ERRORS = {
  YOUTUBE_TAB_OPEN_FAILED: "Failed to activate or open a YouTube tab",
  YOUTUBE_TAB_INSPECT_FAILED: "Failed to inspect the activated YouTube tab",
  CONTENT_SCRIPT_CHECK_FAILED:
    "Failed to check whether the YouTube content script is ready",
} as const;

export type ErrorsKey = keyof typeof ERRORS;
