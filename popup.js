const toggle = document.getElementById("toggle");
const status = document.getElementById("status");

function setStatus(enabled) {
  status.textContent = enabled ? "On for all sites" : "Off for all sites";
}

// Load current state
chrome.storage.sync.get({ enabled: true }, (result) => {
  toggle.checked = result.enabled;
  setStatus(result.enabled);
});

toggle.addEventListener("change", () => {
  const enabled = toggle.checked;
  setStatus(enabled);

  // Persist so new tabs / reloads pick it up
  chrome.storage.sync.set({ enabled });

  // Also update the current tab live, without needing a reload
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const tab = tabs[0];
    if (!tab || !tab.id) return;
    chrome.tabs.sendMessage(tab.id, { type: "GLOW_TOGGLE", enabled }, () => {
      // Ignore errors (e.g. chrome:// pages with no content script)
      void chrome.runtime.lastError;
    });
  });
});
