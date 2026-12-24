// Plain JavaScript: Vite loads this from node_modules while reading the site's
// config, where Node won't strip TypeScript.
import { viteImports } from "./vite-imports.js";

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
      return { optimizeDeps: { include: [...viteImports] } };
    },
  };
}
