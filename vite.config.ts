import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";

export default defineConfig(({ command, mode }) => ({
  server: { host: "::", port: 8080 },
  css: { transformer: "lightningcss" },
  resolve: {
    dedupe: ["react", "react-dom", "@tanstack/react-query", "@tanstack/query-core"],
  },
  // `npm run build:dev` ships React's development build.
  ...(command === "build" &&
    mode === "development" && {
      environments: {
        client: { define: { "process.env.NODE_ENV": JSON.stringify("development") } },
      },
    }),
  plugins: [
    tailwindcss(),
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tanstackStart({
      // src/server.ts wraps the default entry to render an error page when SSR fails.
      server: { entry: "server" },
      importProtection: {
        behavior: "error",
        client: { files: ["**/server/**"], specifiers: ["server-only"] },
      },
    }),
    command === "build" &&
      nitro({
        defaultPreset: "cloudflare-pages",
        // Project name on Cloudflare Pages: the site is served at <name>.pages.dev.
        cloudflare: { wrangler: { name: "carloshenrique" } },
      }),
    viteReact(),
  ],
}));
