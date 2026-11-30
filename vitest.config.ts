import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@components": new URL("./src/components", import.meta.url).pathname,
      "@consts": new URL("./src/consts", import.meta.url).pathname,
      "@core": new URL("./src/core", import.meta.url).pathname,
      "@styles": new URL("./src/styles", import.meta.url).pathname,
      "@utils": new URL("./src/utils", import.meta.url).pathname,
    },
  },
  test: {
    environment: "jsdom",
    include: ["tests/components/**/*.test.ts"],
    setupFiles: ["./tests/setup.ts"],
  },
});
