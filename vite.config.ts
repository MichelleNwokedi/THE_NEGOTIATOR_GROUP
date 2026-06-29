import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: { outDir: "dist", sourcemap: false },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src")
    }
  },
  server: {
    host: "0.0.0.0",
    port: 3000,
    strictPort: true,
    // allowedHosts: ["negotiator-group.com"],
  },
  preview: {
    port: 3000,
    host: "0.0.0.0",
    strictPort: true,
    allowedHosts: ["localhost","negotiator-group-website.com"],
  },
});
