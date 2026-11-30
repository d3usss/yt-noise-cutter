import { webExtensionAdapter } from "@core/browser/webExtensionAdapter";
import { css, html, LitElement } from "lit";
import { customElement } from "lit/decorators.js";

import { EVENTS } from "@consts/events";
import { sharedStyles } from "@styles/shared";
import { handleError } from "@utils/handleError";
import { watchForYouTubeTab } from "@utils/youtube";
import "@components/yt-noise-cutter-active";
import "@components/yt-noise-cutter-inactive";

@customElement("yt-noise-cutter")
export class YtNoiseCutter extends LitElement {
  static properties = {
    isActive: { state: true },
  };

  declare private isActive: boolean;

  constructor() {
    super();
    this.isActive = false;
  }

  static styles = [
    sharedStyles,
    css`
      header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;
      }

      h3 {
        margin: 0;
      }
    `,
  ];

  protected firstUpdated() {
    void this.init();
  }

  private async init() {
    watchForYouTubeTab(() => {
      this.isActive = true;
    });

    try {
      const [tab] = await webExtensionAdapter.queryTabs({
        active: true,
        currentWindow: true,
      });

      if (tab?.id === undefined) {
        return;
      }

      if (!tab.url || new URL(tab.url).hostname !== "www.youtube.com") {
        return;
      }

      const response = await webExtensionAdapter.sendMessage(tab.id, {
        type: EVENTS.PING,
      });

      this.isActive =
        typeof response === "object" &&
        response !== null &&
        "type" in response &&
        response.type === EVENTS.CONTENT_SCRIPT_READY;
    } catch (error) {
      handleError({ key: "CONTENT_SCRIPT_CHECK_FAILED", err: error });
    }
  }

  render() {
    return html`
      <wa-card class="card-header">
        <header slot="header">
          <h3>YouTube Noise Cutter</h3>
          <wa-button appearance="plain" slot="header-actions">
            <wa-icon name="gear" variant="solid" label="Settings"></wa-icon>
          </wa-button>
        </header>
        <wa-divider slot="header-actions"></wa-divider>
        <yt-noise-cutter-inactive
          .isActive=${this.isActive}
        ></yt-noise-cutter-inactive>
        <yt-noise-cutter-active
          .isActive=${this.isActive}
        ></yt-noise-cutter-active>
      </wa-card>
    `;
  }
}
