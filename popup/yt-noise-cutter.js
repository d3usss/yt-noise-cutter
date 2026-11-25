const selectors = {
    PLUGIN_INACTIVE: '#plugin-inactive',
    CONTENT: '#content',
}

browser.runtime.onMessage.addListener((msg, sender) => {
  if (msg.type ===  'CONTENT_SCRIPT_READY') {
    console.log('Content script załadował się w zakładce:', sender.tab?.id, msg.url);
  }
});