// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import type { LovableViteTanstackOptions } from "@lovable.dev/vite-tanstack-config";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

/** The subset of TanStack Start's build options this project sets. */
type StartOptions = {  server: { entry: string };
  prerender?: {
    enabled: boolean;
    routes: Array<string>;
    crawlLinks: boolean;
    failOnError: boolean;
  };
};

// GitHub Pages serves plain files, so that deploy renders the invitation to
// HTML and skips the server bundle. Lovable's own publish keeps the SSR build.
const pagesBuild = process.env["PAGES_BUILD"] === "1";
const repoName = process.env["GITHUB_REPOSITORY"]?.split("/")[1] ?? "";
const pagesBase = repoName === "" ? "/" : `/${repoName}/`;

const tanstackStart: StartOptions = {
  // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
  // nitro/vite builds from this
  server: { entry: "server" },
};

const options: LovableViteTanstackOptions = { tanstackStart };

if (pagesBuild) {
  options.vite = { base: pagesBase };
  options.nitro = false;
  tanstackStart.prerender = {
    enabled: true,
    routes: ["/"],
    crawlLinks: false,
    failOnError: false,
  };
}

export default defineConfig(options);
