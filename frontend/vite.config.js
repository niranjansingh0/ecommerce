import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      manifest: {
        name: "MERN Market",
        short_name: "MERN Market",
        theme_color: "#111827",
        background_color: "#111827",
        display: "standalone",
        start_url: "/",
      },
    }),
  ],
  server: {
    port: 5173,
  },
});
