import { css, html, LitElement } from "lit";
import { customElement, property } from "lit/decorators.js";
import type WaSwitch from "@awesome.me/webawesome/dist/components/switch/switch.js";

import { sharedStyles } from "../styles/shared";
import { EVENTS } from "../consts/events";
import { sendToggleMessage } from "../utils/sendEvents";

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
    `,
  ];

  @property()
  isActive: boolean = false;

  async handleShortLinkToggleChange(event: Event) {
    this.shortsLinkToggle = (event.currentTarget as WaSwitch).checked;
    console.log("Shorts Link Toggle:", this.shortsLinkToggle);

    await sendToggleMessage(EVENTS.SHORTS_LINK_TOGGLE, this.shortsLinkToggle);
  }

  async handleShortsFeedsToggleChange(event: Event) {
    this.shortsFeedsToggle = (event.currentTarget as WaSwitch).checked;
    console.log("Shorts Feeds Toggle:", this.shortsFeedsToggle);

    await sendToggleMessage(EVENTS.SHORTS_FEEDS_TOGGLE, this.shortsFeedsToggle);
  }

  async handleRightSidebarToggleChange(event: Event) {
    this.rightSidebarToggle = (event.currentTarget as WaSwitch).checked;
    console.log("Right Sidebar Toggle:", this.rightSidebarToggle);

    await sendToggleMessage(
      EVENTS.RIGHT_SIDEBAR_TOGGLE,
      this.rightSidebarToggle,
    );
  }

  async handleCommentsToggleChange(event: Event) {
    this.commentsToggle = (event.currentTarget as WaSwitch).checked;
    console.log("Comments Toggle:", this.commentsToggle);

    await sendToggleMessage(EVENTS.COMMENTS_TOGGLE, this.commentsToggle);
  }

  async handleUserCommentsToggleChange(event: Event) {
    this.userCommentsToggle = (event.currentTarget as WaSwitch).checked;
    console.log("User Comments Toggle:", this.userCommentsToggle);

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
              @change=${this.handleShortLinkToggleChange}
            ></wa-switch>
          </div>
          <div class="form-group">
            <label for="shorts-feed-toggle">Hide Shorts feed</label>
            <wa-switch
              id="shorts-feeds-toggle"
              @change=${this.handleShortsFeedsToggleChange}
            ></wa-switch>
          </div>
          <wa-divider></wa-divider>
          <h3>Video Page:</h3>
          <div class="form-group">
            <label for="right-sidebar-toggle">Hide Right Sidebar</label>
            <wa-switch
              id="right-sidebar-toggle"
              @change=${this.handleRightSidebarToggleChange}
            ></wa-switch>
          </div>
          <div class="form-group">
            <label for="comments-toggle">Hide Comments Section</label>
            <wa-switch
              id="comments-toggle"
              @change=${this.handleCommentsToggleChange}
            ></wa-switch>
          </div>
          <div class="form-group">
            <label for="user-comments-toggle">Hide User Comments</label>
            <wa-switch
              id="user-comments-toggle"
              @change=${this.handleUserCommentsToggleChange}
            ></wa-switch>
          </div>
        </form>
      </div>
    `;
  }
}
