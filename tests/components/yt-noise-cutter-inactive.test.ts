import { fixture, fixtureCleanup, elementUpdated } from "@open-wc/testing";
import userEvent from "@testing-library/user-event";
import { html } from "lit";
import { afterEach, describe, expect, it, vi } from "vitest";

import { openYouTube } from "@utils/youtube";
import "@components/yt-noise-cutter-inactive";

vi.mock("@utils/youtube", () => ({
  openYouTube: vi.fn(),
  watchForYouTubeTab: vi.fn(),
}));

describe("yt-noise-cutter-inactive", () => {
  afterEach(() => {
    fixtureCleanup();
    vi.mocked(openYouTube).mockReset();
  });

  it("explains how to activate the extension and opens YouTube on request", async () => {
    const user = userEvent.setup();
    const element = await fixture<HTMLElement>(
      html`<yt-noise-cutter-inactive></yt-noise-cutter-inactive>`,
    );
    await elementUpdated(element);

    expect(element.shadowRoot?.textContent).toContain("Plugin is inactive.");
    expect(element.shadowRoot?.textContent?.replace(/\s+/g, " ")).toContain(
      "You need to visit a YouTube page to activate it.",
    );

    const button = element.shadowRoot?.querySelector("wa-button");
    expect(button).not.toBeNull();
    await user.click(button!);

    expect(openYouTube).toHaveBeenCalledOnce();
  });

  it("hides the inactive notice after activation", async () => {
    const element = await fixture<HTMLElement>(
      html`<yt-noise-cutter-inactive
        .isActive=${true}
      ></yt-noise-cutter-inactive>`,
    );
    await elementUpdated(element);

    expect(
      element.shadowRoot
        ?.querySelector(".wrapper")
        ?.classList.contains("hidden"),
    ).toBe(true);
  });
});
