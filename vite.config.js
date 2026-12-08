import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "vendor-react",
              test: /node_modules[\\/](react|react-dom|scheduler)/,
            },
            {
              name: "vendor-motion",
              test: /node_modules[\\/]framer-motion/,
            },
            {
              name: "vendor-icons",
              test: /node_modules[\\/]react-icons/,
            },
          ],
        },
      },
    },
  },
});
