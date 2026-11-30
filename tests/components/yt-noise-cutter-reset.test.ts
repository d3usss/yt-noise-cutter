import { fixture, fixtureCleanup, elementUpdated } from "@open-wc/testing";
import userEvent from "@testing-library/user-event";
import { html } from "lit";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { resetToggleValuesInStorage } from "@utils/browserStorage";
import { handleError } from "@utils/handleError";
import "@components/yt-noise-cutter-reset";

vi.mock("@utils/browserStorage", () => ({
  resetToggleValuesInStorage: vi.fn(),
}));
vi.mock("@utils/handleError", () => ({
  handleError: vi.fn(),
}));

const query = vi.fn();
const reload = vi.fn();

async function createComponent() {
  const element = await fixture<HTMLElement>(
    html`<yt-noise-cutter-reset></yt-noise-cutter-reset>`,
  );
  await elementUpdated(element);
  return element;
}

describe("yt-noise-cutter-reset", () => {
  beforeEach(() => {
    vi.mocked(resetToggleValuesInStorage).mockReset();
    vi.mocked(resetToggleValuesInStorage).mockResolvedValue(undefined);
    vi.mocked(handleError).mockReset();
    query.mockReset();
    reload.mockReset();
    vi.stubGlobal("browser", {
      tabs: { query, reload },
    });
  });

  afterEach(() => {
    fixtureCleanup();
    vi.unstubAllGlobals();
  });

  it("resets all saved settings and reloads the active YouTube tab", async () => {
    query.mockResolvedValue([
      { id: 42, url: "https://www.youtube.com/watch?v=video" },
    ]);
    reload.mockResolvedValue(undefined);

    const user = userEvent.setup();
    const element = await createComponent();
    const button = element.shadowRoot?.querySelector("wa-button");
    const resetEvent = vi.fn();
    element.addEventListener("settings-reset", resetEvent);

    expect(button?.textContent).toContain("Reset settings and reload YouTube");
    await user.click(button!);

    expect(resetToggleValuesInStorage).toHaveBeenCalledOnce();
    expect(resetEvent).toHaveBeenCalledOnce();
    expect(query).toHaveBeenCalledWith({
      active: true,
      currentWindow: true,
    });
    expect(reload).toHaveBeenCalledWith(42);
    expect(handleError).not.toHaveBeenCalled();
  });

  it("does not reload when resetting storage fails", async () => {
    vi.mocked(resetToggleValuesInStorage).mockRejectedValue(
      new Error("storage failed"),
    );

    const user = userEvent.setup();
    const element = await createComponent();
    const button = element.shadowRoot?.querySelector("wa-button");

    await user.click(button!);

    expect(reload).not.toHaveBeenCalled();
    expect(handleError).toHaveBeenCalledWith(
      expect.objectContaining({
        key: "TOGGLE_STORAGE_FAILED",
        extra: { operation: "reset" },
      }),
    );
  });

  it("reports an error if there is no active YouTube tab to reload", async () => {
    query.mockResolvedValue([{ id: 7, url: "https://example.com/" }]);

    const user = userEvent.setup();
    const element = await createComponent();
    const button = element.shadowRoot?.querySelector("wa-button");

    await user.click(button!);

    expect(resetToggleValuesInStorage).toHaveBeenCalledOnce();
    expect(reload).not.toHaveBeenCalled();
    expect(handleError).toHaveBeenCalledWith(
      expect.objectContaining({ key: "YOUTUBE_TAB_RELOAD_FAILED" }),
    );
  });
});
