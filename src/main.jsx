import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./styles.css";
import { content } from "./content.js";
import { LangProvider } from "./i18n.jsx";

// Colour theme from content.js ("rose" or "classic")
// ("rose-light" builds on "rose", so it gets both classes)
document.documentElement.classList.add(`theme-${content.theme}`);
if (content.theme.startsWith("rose")) document.documentElement.classList.add("theme-rose");

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <LangProvider>
        <App />
      </LangProvider>
    </BrowserRouter>
  </React.StrictMode>
);
