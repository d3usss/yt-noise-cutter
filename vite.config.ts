import { crx, defineManifest } from "@crxjs/vite-plugin";
import { defineConfig } from "vite";

import manifestJson from "./public/manifest.json" with { type: "json" };

export default defineConfig(({ mode }) => {
  if (mode !== "firefox" && mode !== "chrome" && mode !== "safari") {
    throw new Error(`Unsupported browser build target: ${mode}`);
  }

  const manifest = defineManifest({
    ...manifestJson,
    ...(mode === "firefox"
      ? {
          browser_specific_settings: {
            gecko: {
              id: "yt-noise-cutter@mozilla.org",
              data_collection_permissions: { required: ["none"] },
            },
          },
        }
      : {}),
  });

  return {
    resolve: {
      alias: {
        "@components": new URL("./src/components", import.meta.url).pathname,
        "@consts": new URL("./src/consts", import.meta.url).pathname,
        "@core": new URL("./src/core", import.meta.url).pathname,
        "@styles": new URL("./src/styles", import.meta.url).pathname,
        "@utils": new URL("./src/utils", import.meta.url).pathname,
      },
    },
    plugins: [
      crx({
        manifest,
        browser: mode === "firefox" ? "firefox" : "chrome",
        contentScripts: {
          standaloneFiles: ["src/content_scripts/yt-noise-cutter-cs.ts"],
        },
      }),
    ],
    build: {
      outDir: `dist/${mode}`,
    },
  };
});
