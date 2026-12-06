import React from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { structuredData } from "./content";

// Used only at build time to write the page as plain HTML.
export function render() {
  return renderToString(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}

export { structuredData };
