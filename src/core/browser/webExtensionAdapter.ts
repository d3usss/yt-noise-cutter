import type { BrowserAdapter } from "./BrowserAdapter";

export const webExtensionAdapter: BrowserAdapter = {
  queryTabs: (query) => browser.tabs.query(query),
  updateTab: (tabId, properties) => browser.tabs.update(tabId, properties),
  updateWindow: (windowId, properties) =>
    browser.windows.update(windowId, properties),
  createTab: (properties) => browser.tabs.create(properties),
  getTab: (tabId) => browser.tabs.get(tabId),
  reloadTab: (tabId) => browser.tabs.reload(tabId),
  sendMessage: (tabId, message) => browser.tabs.sendMessage(tabId, message),
  getStorage: (keys) => browser.storage.local.get(keys),
  setStorage: (values) => browser.storage.local.set(values),
  onTabUpdated: (listener) => {
    browser.tabs.onUpdated.addListener((tabId, changeInfo, tab) =>
      listener(tabId, changeInfo, tab),
    );
  },
  onTabActivated: (listener) => {
    browser.tabs.onActivated.addListener(({ tabId }) => listener(tabId));
  },
  onMessage: (listener) => {
    browser.runtime.onMessage.addListener((message, _sender, sendResponse) =>
      listener(message, sendResponse),
    );
  },
};
