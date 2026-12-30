// import { defineConfig } from "vite";
//✉️:
import { defineConfig } from "vitest/config";

import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  //✉️:
  test: {
    environment: "jsdom", //✉️: Vitest has two runtime modes.The default mode is to run in a Node.js environment.so we need to switch to jsdom.
    setupFiles: "./src/test/testSetup.ts",
  },
});
