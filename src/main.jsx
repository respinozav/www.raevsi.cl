import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./styles/global.css";

const rootEl = document.getElementById("root");
const appTree = (
  <StrictMode>
    <App />
  </StrictMode>
);

if (rootEl.dataset.prerendered === "true") {
  hydrateRoot(rootEl, appTree);
} else {
  createRoot(rootEl).render(appTree);
}
