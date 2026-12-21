import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // When running `vercel dev`, /api is served by the Python functions.
    proxy: process.env.API_PROXY ? { "/api": process.env.API_PROXY } : undefined,
  },
});
