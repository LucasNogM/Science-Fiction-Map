import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { App } from "./App";
import { FAVICON } from "./logo.ts";
import "./styles/fonts.css";
import "./index.css";

const root = document.getElementById("root");
if (!root) throw new Error("#root element missing from index.html");

// The favicon, drawn as an SVG in the page itself: no file, no request.
const icon = document.createElement("link");
icon.rel = "icon";
icon.type = "image/svg+xml";
icon.href = FAVICON;
document.head.appendChild(icon);

// The page draws once the fonts are in: the layout measures labels to place them
// (docs/visual-system.md, "Typography").
const FACES = [
  '400 15px Poppins',
  'italic 400 15px Poppins',
  '700 15px Poppins',
  '300 15px "Barlow Semi Condensed"',
  '400 15px "Barlow Semi Condensed"',
  '700 15px "Barlow Semi Condensed"',
  '400 16px Literata',
  '600 36px Literata',
  'italic 400 16px Literata',
];

const draw = () => {
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
  requestAnimationFrame(() => requestAnimationFrame(() => (document.body.dataset.ready = "1")));
};

Promise.all(FACES.map((face) => document.fonts.load(face))).then(draw, draw);
