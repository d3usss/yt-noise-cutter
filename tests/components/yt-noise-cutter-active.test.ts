import { fixture, fixtureCleanup, elementUpdated } from "@open-wc/testing";
import userEvent from "@testing-library/user-event";
import { html } from "lit";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { EVENTS } from "@consts/events";
import { getToggleFromStorage } from "@utils/browserStorage";
import { sendToggleMessage } from "@utils/sendEvents";
import "@components/yt-noise-cutter-active";

vi.mock("@utils/browserStorage", () => ({
  getToggleFromStorage: vi.fn(),
}));
vi.mock("@utils/sendEvents", () => ({
  sendToggleMessage: vi.fn(),
}));

const toggles = [
  {
    id: "shorts-link-toggle",
    event: EVENTS.SHORTS_LINK_TOGGLE,
  },
  {
    id: "shorts-feeds-toggle",
    event: EVENTS.SHORTS_FEEDS_TOGGLE,
  },
  {
    id: "right-sidebar-toggle",
    event: EVENTS.RIGHT_SIDEBAR_TOGGLE,
  },
  {
    id: "comments-toggle",
    event: EVENTS.COMMENTS_TOGGLE,
  },
  {
    id: "user-comments-toggle",
    event: EVENTS.USER_COMMENTS_TOGGLE,
  },
] as const;

type SwitchElement = HTMLElement & { checked: boolean };

function getSwitch(element: HTMLElement, id: string): SwitchElement {
  const control = element.shadowRoot?.querySelector<SwitchElement>(`#${id}`);
  if (!control) {
    throw new Error(`Could not find switch #${id}`);
  }
  return control;
}

async function createComponent(isActive = true) {
  const element = await fixture<HTMLElement>(
    html`<yt-noise-cutter-active
      .isActive=${isActive}
    ></yt-noise-cutter-active>`,
  );
  await elementUpdated(element);
  await vi.waitFor(() => {
    expect(getToggleFromStorage).toHaveBeenCalledTimes(toggles.length);
  });
  return element;
}

describe("yt-noise-cutter-active", () => {
  beforeEach(() => {
    vi.mocked(getToggleFromStorage).mockReset();
    vi.mocked(getToggleFromStorage).mockResolvedValue(false);
    vi.mocked(sendToggleMessage).mockReset();
    vi.mocked(sendToggleMessage).mockResolvedValue(undefined);
  });

  afterEach(() => {
    fixtureCleanup();
  });

  it("shows all available settings and reflects the saved values", async () => {
    const enabled = new Set<string>([
      EVENTS.SHORTS_LINK_TOGGLE,
      EVENTS.COMMENTS_TOGGLE,
    ]);
    vi.mocked(getToggleFromStorage).mockImplementation(async (event) =>
      enabled.has(event),
    );

    const element = await createComponent();

    expect(element.shadowRoot?.textContent).toContain("Hide Shorts link");
    expect(element.shadowRoot?.textContent).toContain("Hide Shorts feed");
    expect(element.shadowRoot?.textContent).toContain("Hide Right Sidebar");
    expect(element.shadowRoot?.textContent).toContain("Hide Comments Section");
    expect(element.shadowRoot?.textContent).toContain("Hide User Comments");

    for (const toggle of toggles) {
      expect(getSwitch(element, toggle.id).checked).toBe(
        enabled.has(toggle.event),
      );
    }

    expect(
      element.shadowRoot?.querySelector("yt-noise-cutter-reset"),
    ).not.toBeNull();
  });

  it.each(toggles)(
    "lets the user turn $event on and off",
    async ({ id, event }) => {
      const user = userEvent.setup();
      const element = await createComponent();
      const control = getSwitch(element, id);

      await user.click(control);
      await elementUpdated(element);
      expect(control.checked).toBe(true);
      expect(sendToggleMessage).toHaveBeenLastCalledWith(event, true);

      await user.click(control);
      await elementUpdated(element);
      expect(control.checked).toBe(false);
      expect(sendToggleMessage).toHaveBeenLastCalledWith(event, false);
    },
  );

  it("shows the controls only while the extension is active", async () => {
    const element = await createComponent(false);
    const wrapper = element.shadowRoot?.querySelector(".wrapper");

    expect(wrapper?.classList.contains("hidden")).toBe(true);

    (element as HTMLElement & { isActive: boolean }).isActive = true;
    await elementUpdated(element);

    expect(wrapper?.classList.contains("hidden")).toBe(false);
  });

  it("reloads toggle state after the reset control completes", async () => {
    let isReset = false;
    vi.mocked(getToggleFromStorage).mockImplementation(async () => !isReset);

    const element = await createComponent();
    const resetControl = element.shadowRoot?.querySelector(
      "yt-noise-cutter-reset",
    );

    for (const toggle of toggles) {
      expect(getSwitch(element, toggle.id).checked).toBe(true);
    }

    isReset = true;
    resetControl?.dispatchEvent(
      new CustomEvent("settings-reset", { bubbles: true, composed: true }),
    );

    await vi.waitFor(() => {
      for (const toggle of toggles) {
        expect(getSwitch(element, toggle.id).checked).toBe(false);
      }
    });
    expect(getToggleFromStorage).toHaveBeenCalledTimes(toggles.length * 2);
  });
});
