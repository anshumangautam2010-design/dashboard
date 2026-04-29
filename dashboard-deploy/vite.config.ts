import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

const port = Number(process.env.PORT) || 5173;
const basePath = process.env.BASE_PATH || "/";

export default defineConfig({
  base: basePath,
  define: {
    "import.meta.env.VITE_WORKER_API_KEY": JSON.stringify(process.env.WORKER_API_KEY || ""),
    "import.meta.env.VITE_ADMIN_KEY":      JSON.stringify(process.env.ADMIN_KEY || ""),
    "import.meta.env.VITE_TOTP_SECRET":    JSON.stringify(process.env.TOTP_SECRET || ""),
    "import.meta.env.VITE_API_BASE_URL":   JSON.stringify(process.env.VITE_API_BASE_URL || ""),
  },
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@":       path.resolve(import.meta.dirname, "src"),
      "@assets": path.resolve(import.meta.dirname, "assets"),
    },
    dedupe: ["react", "react-dom"],
  },
  root: path.resolve(import.meta.dirname),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist"),
    emptyOutDir: true,
  },
  server:  { port, host: "0.0.0.0", allowedHosts: true },
  preview: { port, host: "0.0.0.0", allowedHosts: true },
});
