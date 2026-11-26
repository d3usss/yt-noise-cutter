import { css, html, LitElement } from "lit";
import { customElement, property } from "lit/decorators.js";

import { sharedStyles } from "../styles/shared";
import { openYouTube } from "../utils/youtube";

@customElement("yt-noise-cutter-inactive")
export class YtNoiseCutterInactive extends LitElement {
  static styles = [
    sharedStyles,
    css`
      h3,
      p {
        margin: 0;
      }

      .wrapper {
        width: 300px;
      }

      .wrapper wa-callout {
        display: flex;
        flex-direction: column;
      }

      .content {
        display: flex;
        flex-direction: row;
        gap: 2rem;
      }

      wa-button {
        margin-top: 1rem;
        width: 100%;
      }
    `,
  ];

  @property()
  isActive: boolean = false;

  render() {
    return html`
      <div class=${`wrapper ${this.isActive ? "hidden" : ""}`}>
        <wa-callout size="m">
          <section class="content">
            <wa-icon
              name="hand-point-right"
              animation="wag"
              label="Wagging Finger"
              style="font-size: 2em; --animation-duration: 2s; --wag-angle: 45deg;"
            ></wa-icon>
            <p>
              <strong>Plugin is inactive.</strong> You need to visit a YouTube
              page to activate it.
            </p>
          </section>
          <wa-button @click=${openYouTube}>Open YouTube</wa-button>
        </wa-callout>
        <p></p>
      </div>
    `;
  }
}
