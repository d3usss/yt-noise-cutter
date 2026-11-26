import { css, html, LitElement } from "lit";
import { customElement, property } from "lit/decorators.js";

import { sharedStyles } from "../styles/shared";

@customElement("yt-noise-cutter-active")
export class YtNoiseCutterActive extends LitElement {
  static styles = [sharedStyles, css``];

  @property()
  isActive: boolean = false;

  render() {
    return html`
      <div class=${this.isActive ? "" : "hidden"}>
        <button id="hide-side-panel">
          Hide Side Panel with additional videos
        </button>
      </div>
    `;
  }
}
