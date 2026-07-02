import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Standard Vite + React config. No special setup required.
export default defineConfig({
  plugins: [react()],
});
