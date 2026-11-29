export const SELECTORS = {
  PLUGIN_INACTIVE: "#plugin-inactive",
  CONTENT: "#content",
  OPEN_YOUTUBE_BUTTON: "#open-youtube",
} as const;

export const YT_SELECTORS_SINGLE = {
  SHORTS_LINK: "[title=Shorts]",
  RIGHT_SIDEBAR: "#secondary",
  COMMENTS: "#comments",
  USER_COMMENTS: "#comments #contents",
} as const;

export const YT_SELECTORS_ALL = {
  SHORTS_FEEDS:
    "#primary grid-shelf-view-model:has(ytm-shorts-lockup-view-model)",
};
