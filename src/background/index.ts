/// <reference types="chrome" />

console.log("Background Service Worker - WORKING");

chrome.runtime.onInstalled.addListener(() => {
  console.log("Extension installed or updated!");
});

// Open the extension in a new tab when the extension icon is clicked
chrome.action.onClicked.addListener(() => {
  chrome.tabs.create({
    url: chrome.runtime.getURL("index.html"),
  });
});
