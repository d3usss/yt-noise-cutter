export interface BrowserTab {
  id?: number;
  windowId?: number;
  active?: boolean;
  url?: string;
}

export interface BrowserMessage {
  type?: string;
  value?: unknown;
}

export interface BrowserAdapter {
  queryTabs(query: {
    active?: boolean;
    currentWindow?: boolean;
    url?: string;
  }): Promise<BrowserTab[]>;
  updateTab(
    tabId: number,
    properties: { active: boolean },
  ): Promise<BrowserTab>;
  updateWindow(
    windowId: number,
    properties: { focused: boolean },
  ): Promise<unknown>;
  createTab(properties: { url: string }): Promise<BrowserTab>;
  getTab(tabId: number): Promise<BrowserTab>;
  reloadTab(tabId: number): Promise<void>;
  sendMessage(tabId: number, message: unknown): Promise<unknown>;
  getStorage(keys: string | string[]): Promise<Record<string, unknown>>;
  setStorage(values: Record<string, unknown>): Promise<void>;
  onTabUpdated(
    listener: (
      tabId: number,
      changeInfo: { url?: string; status?: string },
      tab: BrowserTab,
    ) => void,
  ): void;
  onTabActivated(listener: (tabId: number) => void): void;
  onMessage(
    listener: (
      message: BrowserMessage,
      sendResponse: (response: unknown) => void,
    ) => boolean | void,
  ): void;
}
