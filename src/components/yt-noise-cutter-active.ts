import { css, html, LitElement } from "lit";
import { customElement, property } from "lit/decorators.js";

import { sharedStyles } from "../styles/shared";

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

  render() {
    return html`
      <div class=${`wrapper ${this.isActive ? "" : "hidden"}`}>
        <p>
          Show/Hide elements on youtube pages. For less addictive experience.
        </p>
        <h3>Shorts:</h3>
        <div class="form-group">
          <label for="shorts-toggle">Hide Shorts link</label>
          <wa-switch
            id="shorts-link-toggle"
            checked=${this.shortsLinkToggle}
          ></wa-switch>
        </div>
        <div class="form-group">
          <label for="shorts-feed-toggle">Hide Shorts feed</label>
          <wa-switch
            id="shorts-feeds-toggle"
            checked=${this.shortsFeedsToggle}
          ></wa-switch>
        </div>
        <wa-divider></wa-divider>
        <h3>Video Page:</h3>
        <div class="form-group">
          <label for="right-sidebar-toggle">Hide Right Sidebar</label>
          <wa-switch
            id="right-sidebar-toggle"
            checked=${this.rightSidebarToggle}
          ></wa-switch>
        </div>
        <div class="form-group">
          <label for="comments-toggle">Hide Comments Section</label>
          <wa-switch
            id="comments-toggle"
            checked=${this.commentsToggle}
          ></wa-switch>
        </div>
        <div class="form-group">
          <label for="user-comments-toggle">Hide User Comments</label>
          <wa-switch
            id="user-comments-toggle"
            checked=${this.userCommentsToggle}
          ></wa-switch>
        </div>
      </div>
    `;
  }
}
