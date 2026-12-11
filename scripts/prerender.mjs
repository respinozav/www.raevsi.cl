import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import React from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distHtmlPath = path.join(rootDir, "dist", "index.html");

async function prerender() {
  const vite = await createServer({
    root: rootDir,
    logLevel: "error",
    server: { middlewareMode: true },
    appType: "custom",
    optimizeDeps: { noDiscovery: true }
  });

  try {
    const { default: App } = await vite.ssrLoadModule("/src/App.jsx");
    const appHtml = renderToString(React.createElement(App));

    const template = fs.readFileSync(distHtmlPath, "utf8");
    const rootPattern = /<div id="root">[\s\S]*?<\/div><!-- \/root -->/;

    if (!rootPattern.test(template)) {
      throw new Error(
        "No se encontró el marcador <div id=\"root\">...</div><!-- /root --> en dist/index.html"
      );
    }

    const rendered = template.replace(
      rootPattern,
      `<div id="root" data-prerendered="true">${appHtml}</div>`
    );

    fs.writeFileSync(distHtmlPath, rendered, "utf8");
    console.log("Prerenderizado SEO completado en dist/index.html");
  } finally {
    await vite.close();
  }
}

prerender().catch((err) => {
  console.error("Error durante el prerenderizado:", err);
  process.exit(1);
});
