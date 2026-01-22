/// <reference types="chrome" />

chrome.runtime.onInstalled.addListener(() => {
  // Extension installed or updated
});

chrome.action.onClicked.addListener(() => {
  chrome.tabs.create({
    url: chrome.runtime.getURL("index.html"),
  });
});
