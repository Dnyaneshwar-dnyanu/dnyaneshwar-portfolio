import { readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

// Use Vite's JSX and environment handling to render the same page at build time.
const vite = await createServer({
  mode: "production",
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});

try {
  const { default: App } = await vite.ssrLoadModule("/src/App.jsx");
  const content = renderToString(createElement(App));
  const file = "dist/index.html";
  const html = await readFile(file, "utf8");
  const root = '<div id="root"></div>';
  if (!html.includes(root)) throw new Error("Portfolio root missing from build");
  await writeFile(file, html.replace(root, () => '<div id="root">' + content + '</div>'));
} finally {
  await vite.close();
}
