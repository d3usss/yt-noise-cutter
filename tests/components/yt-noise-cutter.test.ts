import { fixture, fixtureCleanup, elementUpdated } from "@open-wc/testing";
import { html } from "lit";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { EVENTS } from "@consts/events";
import { watchForYouTubeTab } from "@utils/youtube";
import "@components/yt-noise-cutter";

vi.mock("@utils/youtube", () => ({
  openYouTube: vi.fn(),
  watchForYouTubeTab: vi.fn(),
}));
vi.mock("@utils/handleError", () => ({
  handleError: vi.fn(),
}));
vi.mock("@utils/browserStorage", () => ({
  getToggleFromStorage: vi.fn().mockResolvedValue(false),
}));
vi.mock("@utils/sendEvents", () => ({
  sendToggleMessage: vi.fn().mockResolvedValue(undefined),
}));

const query = vi.fn();
const sendMessage = vi.fn();
let activateWhenYouTubeIsDetected: (() => void) | undefined;

async function createComponent() {
  const element = await fixture<HTMLElement>(
    html`<yt-noise-cutter></yt-noise-cutter>`,
  );
  await elementUpdated(element);
  await vi.waitFor(() => {
    expect(query).toHaveBeenCalledOnce();
    expect(getVisibility(element).active).toBeDefined();
    expect(getVisibility(element).inactive).toBeDefined();
  });
  const activeElement = element.shadowRoot?.querySelector(
    "yt-noise-cutter-active",
  ) as (HTMLElement & { updateComplete: Promise<unknown> }) | null;
  const inactiveElement = element.shadowRoot?.querySelector(
    "yt-noise-cutter-inactive",
  ) as (HTMLElement & { updateComplete: Promise<unknown> }) | null;
  await Promise.all([
    activeElement?.updateComplete,
    inactiveElement?.updateComplete,
  ]);
  return element;
}

function getVisibility(element: HTMLElement) {
  return {
    active: element.shadowRoot
      ?.querySelector("yt-noise-cutter-active")
      ?.shadowRoot?.querySelector(".wrapper"),
    inactive: element.shadowRoot
      ?.querySelector("yt-noise-cutter-inactive")
      ?.shadowRoot?.querySelector(".wrapper"),
  };
}

describe("yt-noise-cutter", () => {
  beforeEach(() => {
    activateWhenYouTubeIsDetected = undefined;
    vi.mocked(watchForYouTubeTab).mockReset();
    vi.mocked(watchForYouTubeTab).mockImplementation((callback) => {
      activateWhenYouTubeIsDetected = callback;
    });
    query.mockReset();
    sendMessage.mockReset();
    vi.stubGlobal("browser", {
      tabs: {
        query,
        sendMessage,
      },
    });
  });

  afterEach(() => {
    fixtureCleanup();
    vi.unstubAllGlobals();
  });

  it("shows the inactive guidance when the current tab is not YouTube", async () => {
    query.mockResolvedValue([{ id: 1, url: "https://example.com/" }]);

    const element = await createComponent();
    const visibility = getVisibility(element);

    expect(element.shadowRoot?.textContent).toContain("YouTube Noise Cutter");
    expect(visibility.inactive?.classList.contains("hidden")).toBe(false);
    expect(visibility.active?.classList.contains("hidden")).toBe(true);
    expect(sendMessage).not.toHaveBeenCalled();
  });

  it("activates when the YouTube content script responds as ready", async () => {
    query.mockResolvedValue([
      { id: 42, url: "https://www.youtube.com/watch?v=video" },
    ]);
    sendMessage.mockResolvedValue({ type: EVENTS.CONTENT_SCRIPT_READY });

    const element = await createComponent();

    await vi.waitFor(() => {
      const visibility = getVisibility(element);
      expect(visibility.active?.classList.contains("hidden")).toBe(false);
      expect(visibility.inactive?.classList.contains("hidden")).toBe(true);
    });
    expect(sendMessage).toHaveBeenCalledWith(42, { type: EVENTS.PING });
  });

  it("keeps the inactive guidance when the content script is not ready", async () => {
    query.mockResolvedValue([{ id: 42, url: "https://www.youtube.com/" }]);
    sendMessage.mockResolvedValue({ type: "NOT_READY" });

    const element = await createComponent();

    await vi.waitFor(() => {
      const visibility = getVisibility(element);
      expect(visibility.inactive?.classList.contains("hidden")).toBe(false);
      expect(visibility.active?.classList.contains("hidden")).toBe(true);
    });
  });

  it("activates when YouTube is detected after the popup opens", async () => {
    query.mockResolvedValue([{ id: 1, url: "https://example.com/" }]);
    const element = await createComponent();

    activateWhenYouTubeIsDetected?.();

    await vi.waitFor(() => {
      const visibility = getVisibility(element);
      expect(visibility.active?.classList.contains("hidden")).toBe(false);
      expect(visibility.inactive?.classList.contains("hidden")).toBe(true);
    });
  });
});
