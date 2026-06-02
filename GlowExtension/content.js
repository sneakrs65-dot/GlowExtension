const style = document.createElement("style");

style.textContent = `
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

document.head.appendChild(style);