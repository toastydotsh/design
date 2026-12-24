// Plain JavaScript: Vite loads this from node_modules while reading the site's
// config, where Node won't strip TypeScript.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const source = fileURLToPath(new URL(".", import.meta.url));
const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
const peers = new Set(Object.keys(pkg.peerDependencies ?? {}));

/** Every bare module the components import, React aside. */
function imports() {
  const found = new Set();
  for (const entry of readdirSync(source, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile() || !/\.tsx?$/.test(entry.name) || entry.name.endsWith(".d.ts")) continue;
    const text = readFileSync(join(entry.parentPath, entry.name), "utf8");
    for (const [, specifier] of text.matchAll(/from "([^".][^"]*)"/g)) {
      if (specifier !== "react") found.add(specifier);
    }
  }
  return [...found].sort();
}

/** The package name a specifier imports from, scoped or not. */
function packageOf(specifier) {
  const parts = specifier.split("/");
  return specifier.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0];
}

/**
 * Pre-bundles what the components import, for Vite's dev server. The
 * components ship as TypeScript source, which Vite's dependency scan doesn't
 * follow, so without this it finds Base UI only once the page requests it and
 * serves it unbundled; Base UI's CommonJS dependencies then fail to import.
 *
 * ```ts
 * import toastyDesign from "@toasty/design/vite";
 * export default defineConfig({ plugins: [react(), tailwindcss(), toastyDesign()] });
 * ```
 */
export default function toastyDesign() {
  return {
    name: "@toasty/design",
    config() {
      const include = imports().map((specifier) =>
        // The site provides peers; the package brings its other dependencies.
        peers.has(packageOf(specifier)) ? specifier : `${pkg.name} > ${specifier}`,
      );
      return { optimizeDeps: { include } };
    },
  };
}
