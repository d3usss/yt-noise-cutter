import { css, html, LitElement } from "lit";
import { EVENTS } from "../consts/events";
import { handleError } from "../utils/handleError";
import { openYouTube, watchForYouTubeTab } from "../utils/youtube";

class YtNoiseCutter extends LitElement {
  static properties = {
    isActive: { state: true },
  };

  declare private isActive: boolean;

  constructor() {
    super();
    this.isActive = false;
  }

  static styles = css`
    :host {
      display: block;
      width: 300px;
    }

    .hidden {
      display: none;
    }
  `;

  protected firstUpdated() {
    void this.init();
  }

  private async init() {
    watchForYouTubeTab(() => {
      this.isActive = true;
    });

    try {
      const [tab] = await browser.tabs.query({
        active: true,
        currentWindow: true,
      });

      if (tab?.id === undefined) {
        return;
      }

      if (!tab.url || new URL(tab.url).hostname !== "www.youtube.com") {
        return;
      }

      const response = await browser.tabs.sendMessage(tab.id, {
        type: EVENTS.PING,
      });

      this.isActive = response?.type === EVENTS.CONTENT_SCRIPT_READY;
    } catch (error) {
      handleError({ key: "CONTENT_SCRIPT_CHECK_FAILED", err: error });
    }
  }

  render() {
    return html`
      <header>YT Noise Cutter</header>
      <main>
        <div class=${this.isActive ? "hidden" : ""}>
          <p>
            Plugin is inactive. You need to visit a YouTube page to activate it.
          </p>
          <button @click=${openYouTube}>Open YouTube</button>
        </div>
        <div class=${this.isActive ? "" : "hidden"}>
          <button id="hide-side-panel">
            Hide Side Panel with additional videos
          </button>
        </div>
      </main>
    `;
  }
}

customElements.define("yt-noise-cutter", YtNoiseCutter);

export default YtNoiseCutter;
