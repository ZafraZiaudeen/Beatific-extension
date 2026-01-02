/// <reference types="chrome" />

console.log("Background Service Worker - WORKING");

chrome.runtime.onInstalled.addListener(() => {
  console.log("Extension installed or updated!");
});