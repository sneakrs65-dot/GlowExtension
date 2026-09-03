const STYLE_ID = "glow-bloom-text-style";

const CSS = `
/* =========================
   TEXT GLOW (unchanged)
========================= */
body, p, span, a, h1, h2, h3, h4, h5, h6, li {
  text-shadow: 0 0 25px currentColor;
}

/* =========================
   IMAGE + VIDEO WRAPPER
========================= */

img, video {
  position: relative;
  border-radius: 12px;
  z-index: 2;
}

/* fake "color aura layer" */
img::after, video::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;

  background: inherit;
  filter: blur(20px) saturate(1.5);
  opacity: 0.7;
  transform: scale(1.08);
  border-radius: inherit;
}

/* fallback glow if pseudo-element fails (videos especially) */
img, video {
  box-shadow: 0 0 30px rgba(255,255,255,0.15);
}

/* hover intensifies aura */
img:hover, video:hover {
  transform: scale(1.02);
  transition: 0.2s ease;
}

/* page polish */
body {
  filter: contrast(1.05) saturate(1.1);
}
`;

function injectStyle() {
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = CSS;
  (document.head || document.documentElement).appendChild(style);
}

function removeStyle() {
  const existing = document.getElementById(STYLE_ID);
  if (existing) existing.remove();
}

function applyState(enabled) {
  if (enabled) {
    injectStyle();
  } else {
    removeStyle();
  }
}

// Load saved state on page load (defaults to ON if never set)
chrome.storage.sync.get({ enabled: true }, (result) => {
  applyState(result.enabled);
});

// React to toggles from the popup while the page is already open
chrome.runtime.onMessage.addListener((message) => {
  if (message && message.type === "GLOW_TOGGLE") {
    applyState(message.enabled);
  }
});

// React to storage changes (covers other tabs updating the same setting)
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "sync" && changes.enabled) {
    applyState(changes.enabled.newValue);
  }
});
