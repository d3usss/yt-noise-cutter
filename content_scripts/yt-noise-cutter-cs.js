(function () {
  /**
   * Check and set a global guard variable to
   * ensure that if this content script is injected into a page again,
   * it returns (and does nothing).
   */
  if (window.hasRun) {
    return;
  }
  window.hasRun = true;

  /**
   * Send event massage that content script is ready to unlock the extension
   */
  console.log('CS loaded');

  browser.runtime.onMessage.addListener(async (message) => {
    if (message.type === "PING") {
      return { type: "CONTENT_SCRIPT_READY" };
    }
  });
})();