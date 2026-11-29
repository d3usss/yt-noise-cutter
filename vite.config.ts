import { crx, defineManifest } from "@crxjs/vite-plugin";
import { defineConfig } from "vite";

import manifestJson from "./public/manifest.json" with { type: "json" };

const manifest = defineManifest({
  ...manifestJson,
  browser_specific_settings: {
    ...manifestJson.browser_specific_settings,
    gecko: {
      ...manifestJson.browser_specific_settings.gecko,
      data_collection_permissions: { required: ["none"] },
    },
  },
});

export default defineConfig({
  resolve: {
    alias: {
      "@components": new URL("./src/components", import.meta.url).pathname,
      "@consts": new URL("./src/consts", import.meta.url).pathname,
      "@styles": new URL("./src/styles", import.meta.url).pathname,
      "@utils": new URL("./src/utils", import.meta.url).pathname,
    },
  },
  plugins: [crx({ manifest, browser: "firefox" })],
});
