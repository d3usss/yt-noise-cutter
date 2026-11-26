import { render, html } from "lit";
import "./components/yt-noise-cutter";

render(
  html`<yt-noise-cutter></yt-noise-cutter>`,
  document.getElementById("noise-cutter-app")!,
);
