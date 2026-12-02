import { readFile, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const dist = resolve(import.meta.dirname, "../dist");
const ssrDist = resolve(import.meta.dirname, "../dist-ssr");
const placeholder = '<div id="root"></div>';

const { render } = (await import(pathToFileURL(resolve(ssrDist, "entry-server.js")).href)) as { render: () => string };

const indexPath = resolve(dist, "index.html");
const template = await readFile(indexPath, "utf8");

if (!template.includes(placeholder)) {
  throw new Error(`Could not find ${placeholder} in ${indexPath}`);
}

await writeFile(indexPath, template.replace(placeholder, `<div id="root">${render()}</div>`));
await rm(ssrDist, { recursive: true, force: true });
