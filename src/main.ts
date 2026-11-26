import { render, html } from "lit";

import "@awesome.me/webawesome/dist/styles/webawesome.css";
import "@awesome.me/webawesome/dist/styles/themes/default.css";
import "@awesome.me/webawesome/dist/components/switch/switch.js";
import "@awesome.me/webawesome/dist/components/card/card.js";
import "@awesome.me/webawesome/dist/components/divider/divider.js";
import "@awesome.me/webawesome/dist/components/button/button.js";
import "@awesome.me/webawesome/dist/components/icon/icon.js";
import "@awesome.me/webawesome/dist/components/callout/callout.js";

import "@fontsource/roboto/400.css";
import "@fontsource/roboto/700.css";

import "./components/yt-noise-cutter";

render(
  html`<yt-noise-cutter></yt-noise-cutter>`,
  document.getElementById("noise-cutter-app")!,
);
