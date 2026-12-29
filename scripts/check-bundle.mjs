import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { gzipSync } from "node:zlib";

const root = process.cwd();
const nextDir = join(root, ".next");
const indexHtml = join(nextDir, "server", "app", "index.html");
// All emitted JS, including the pdf.js worker under static/media.
const chunksDir = join(nextDir, "static");
const budgetBytes = 230 * 1024;

if (!existsSync(indexHtml) || !existsSync(chunksDir)) {
  console.error("No production build found. Run `npm run build` first.");
  process.exit(1);
}

const html = readFileSync(indexHtml, "utf8");
const initialPaths = new Set(
  [...html.matchAll(/<script[^>]+src="([^"]+\.(?:js|mjs))"/g)].map((match) =>
    match[1].replace(/^\/_next\//, ""),
  ),
);

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  });
}

const allChunks = walk(chunksDir)
  .filter((path) => /\.(?:js|mjs)$/.test(path))
  .map((path) => {
    const contents = readFileSync(path);
    return {
      path: relative(nextDir, path),
      raw: statSync(path).size,
      gzip: gzipSync(contents).length,
    };
  });

const initial = allChunks.filter((chunk) => initialPaths.has(chunk.path));
const lazy = allChunks.filter((chunk) => !initialPaths.has(chunk.path));
const sum = (chunks, key) => chunks.reduce((total, chunk) => total + chunk[key], 0);
const kb = (bytes) => `${(bytes / 1024).toFixed(1)} KB`;

const initialGzip = sum(initial, "gzip");
console.log(
  `Initial JavaScript: ${initial.length} files, ${kb(sum(initial, "raw"))} raw, ${kb(initialGzip)} gzip`,
);
console.log(
  `Lazy JavaScript:    ${lazy.length} files, ${kb(sum(lazy, "raw"))} raw, ${kb(sum(lazy, "gzip"))} gzip`,
);

const largestLazy = [...lazy].sort((a, b) => b.gzip - a.gzip).slice(0, 5);
if (largestLazy.length) {
  console.log("Largest lazy chunks (gzip):");
  for (const chunk of largestLazy) console.log(`  ${kb(chunk.gzip)}  ${chunk.path}`);
}

if (initialGzip > budgetBytes) {
  console.warn(
    `Warning: initial JavaScript is ${kb(initialGzip)} gzip, above the ${kb(budgetBytes)} budget.`,
  );
} else {
  console.log(`Within the ${kb(budgetBytes)} initial JavaScript gzip budget.`);
}
