// import { defineConfig } from "vite";
//✉️:
import { defineConfig } from "vitest/config";

import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true, //✉️: With globals: true, there is no need to import keywords such as describe, test and expect into the tests.
    setupFiles: "./src/testSetup.ts",
  },
});
