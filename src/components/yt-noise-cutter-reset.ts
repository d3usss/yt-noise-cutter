import { webExtensionAdapter } from "@core/browser/webExtensionAdapter";
import { css, html, LitElement } from "lit";
import { customElement } from "lit/decorators.js";

import { ERRORS } from "@consts/errors";
import { sharedStyles } from "@styles/shared";
import { resetToggleValuesInStorage } from "@utils/browserStorage";
import { handleError } from "@utils/handleError";

@customElement("yt-noise-cutter-reset")
export class YtNoiseCutterReset extends LitElement {
  static properties = {
    isResetting: { state: true },
  };

  declare private isResetting: boolean;

  constructor() {
    super();
    this.isResetting = false;
  }

  static styles = [
    sharedStyles,
    css`
      wa-button {
        width: 100%;
      }
    `,
  ];

  private async resetSettings() {
    this.isResetting = true;

    try {
      await resetToggleValuesInStorage();
    } catch (error) {
      handleError({
        key: "TOGGLE_STORAGE_FAILED",
        err: error,
        extra: { operation: "reset" },
      });
      this.isResetting = false;
      return;
    }

    this.dispatchEvent(
      new CustomEvent("settings-reset", { bubbles: true, composed: true }),
    );

    try {
      const [tab] = await webExtensionAdapter.queryTabs({
        active: true,
        currentWindow: true,
      });

      if (
        tab?.id === undefined ||
        !tab.url ||
        new URL(tab.url).hostname !== "www.youtube.com"
      ) {
        throw new Error(ERRORS.YOUTUBE_TAB_RELOAD_FAILED);
      }

      await webExtensionAdapter.reloadTab(tab.id);
    } catch (error) {
      handleError({ key: "YOUTUBE_TAB_RELOAD_FAILED", err: error });
    } finally {
      this.isResetting = false;
    }
  }

  render() {
    return html`
      <wa-button
        variant="danger"
        ?disabled=${this.isResetting}
        @click=${() => this.resetSettings()}
      >
        ${this.isResetting ? "Resetting..." : "Reset settings and reload YouTube"}
      </wa-button>
    `;
  }
}
