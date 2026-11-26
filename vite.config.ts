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
  plugins: [crx({ manifest, browser: "firefox" })],
});
