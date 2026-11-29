import type WaSwitch from "@awesome.me/webawesome/dist/components/switch/switch.js";

import { css, html, LitElement } from "lit";
import { customElement, property } from "lit/decorators.js";

import { EVENTS } from "@consts/events";
import { sharedStyles } from "@styles/shared";
import { getToggleFromStorage } from "@utils/browserStorage";
import { handleError } from "@utils/handleError";
import { sendToggleMessage } from "@utils/sendEvents";
import "@components/yt-noise-cutter-reset";

@customElement("yt-noise-cutter-active")
export class YtNoiseCutterActive extends LitElement {
  static properties = {
    shortsLinkToggle: { state: true },
    shortsFeedsToggle: { state: true },
    rightSidebarToggle: { state: true },
    commentsToggle: { state: true },
    userCommentsToggle: { state: true },
  };

  declare private shortsLinkToggle: boolean;
  declare private shortsFeedsToggle: boolean;
  declare private rightSidebarToggle: boolean;
  declare private commentsToggle: boolean;
  declare private userCommentsToggle: boolean;

  constructor() {
    super();
    this.shortsLinkToggle = false;
    this.shortsFeedsToggle = false;
    this.rightSidebarToggle = false;
    this.commentsToggle = false;
    this.userCommentsToggle = false;
  }

  protected firstUpdated() {
    void this.loadToggleValues();
  }

  private async loadToggleValues() {
    try {
      [
        this.shortsLinkToggle,
        this.shortsFeedsToggle,
        this.rightSidebarToggle,
        this.commentsToggle,
        this.userCommentsToggle,
      ] = await Promise.all([
        getToggleFromStorage(EVENTS.SHORTS_LINK_TOGGLE),
        getToggleFromStorage(EVENTS.SHORTS_FEEDS_TOGGLE),
        getToggleFromStorage(EVENTS.RIGHT_SIDEBAR_TOGGLE),
        getToggleFromStorage(EVENTS.COMMENTS_TOGGLE),
        getToggleFromStorage(EVENTS.USER_COMMENTS_TOGGLE),
      ]);
    } catch (error) {
      handleError({
        key: "TOGGLE_STORAGE_FAILED",
        err: error,
        extra: { operation: "read" },
      });
    }
  }

  static styles = [
    sharedStyles,
    css`
      .wrapper {
        width: 300px;
      }

      .form-group {
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 0.5rem;
      }

      yt-noise-cutter-reset {
        display: block;
        margin-top: 1rem;
      }
    `,
  ];

  @property()
  isActive: boolean = false;

  async handleShortLinkToggleChange(event: Event) {
    this.shortsLinkToggle = (event.currentTarget as WaSwitch).checked;

    await sendToggleMessage(EVENTS.SHORTS_LINK_TOGGLE, this.shortsLinkToggle);
  }

  async handleShortsFeedsToggleChange(event: Event) {
    this.shortsFeedsToggle = (event.currentTarget as WaSwitch).checked;

    await sendToggleMessage(EVENTS.SHORTS_FEEDS_TOGGLE, this.shortsFeedsToggle);
  }

  async handleRightSidebarToggleChange(event: Event) {
    this.rightSidebarToggle = (event.currentTarget as WaSwitch).checked;

    await sendToggleMessage(
      EVENTS.RIGHT_SIDEBAR_TOGGLE,
      this.rightSidebarToggle,
    );
  }

  async handleCommentsToggleChange(event: Event) {
    this.commentsToggle = (event.currentTarget as WaSwitch).checked;

    await sendToggleMessage(EVENTS.COMMENTS_TOGGLE, this.commentsToggle);
  }

  async handleUserCommentsToggleChange(event: Event) {
    this.userCommentsToggle = (event.currentTarget as WaSwitch).checked;

    await sendToggleMessage(
      EVENTS.USER_COMMENTS_TOGGLE,
      this.userCommentsToggle,
    );
  }

  render() {
    return html`
      <div class=${`wrapper ${this.isActive ? "" : "hidden"}`}>
        <p>
          Show/Hide elements on youtube pages. For less addictive experience.
        </p>
        <form>
          <h3>Shorts:</h3>
          <div class="form-group">
            <label for="shorts-link-toggle">Hide Shorts link</label>
            <wa-switch
              id="shorts-link-toggle"
              .checked=${this.shortsLinkToggle}
              @change=${(event: Event) =>
                this.handleShortLinkToggleChange(event)}
            ></wa-switch>
          </div>
          <div class="form-group">
            <label for="shorts-feed-toggle">Hide Shorts feed</label>
            <wa-switch
              id="shorts-feeds-toggle"
              .checked=${this.shortsFeedsToggle}
              @change=${(event: Event) =>
                this.handleShortsFeedsToggleChange(event)}
            ></wa-switch>
          </div>
          <wa-divider></wa-divider>
          <h3>Video Page:</h3>
          <div class="form-group">
            <label for="right-sidebar-toggle">Hide Right Sidebar</label>
            <wa-switch
              id="right-sidebar-toggle"
              .checked=${this.rightSidebarToggle}
              @change=${(event: Event) =>
                this.handleRightSidebarToggleChange(event)}
            ></wa-switch>
          </div>
          <div class="form-group">
            <label for="comments-toggle">Hide Comments Section</label>
            <wa-switch
              id="comments-toggle"
              .checked=${this.commentsToggle}
              @change=${(event: Event) =>
                this.handleCommentsToggleChange(event)}
            ></wa-switch>
          </div>
          <div class="form-group">
            <label for="user-comments-toggle">Hide User Comments</label>
            <wa-switch
              id="user-comments-toggle"
              .checked=${this.userCommentsToggle}
              @change=${(event: Event) =>
                this.handleUserCommentsToggleChange(event)}
            ></wa-switch>
          </div>
        </form>
        <yt-noise-cutter-reset
          @settings-reset=${() => this.loadToggleValues()}
        ></yt-noise-cutter-reset>
      </div>
    `;
  }
}
