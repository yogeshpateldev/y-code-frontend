import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";
import { nitro } from "nitro/vite";

export default defineConfig({
  ssr: {
    noExternal: true,
  },
  plugins: [
    tsconfigPaths(),
    tanstackStart({
      server: { entry: "server" }
    }),
    nitro({
      preset: "vercel",
      noExternals: true,
      externals: {
        inline: [
          "tslib",
          /@radix-ui/,
          "lucide-react",
          "clsx",
          "tailwind-merge",
          "cmdk",
          "sonner",
          "vaul",
          "input-otp",
          "class-variance-authority",
          "recharts",
          "lodash",
          "date-fns"
        ]
      }
    }),
    react(),
    tailwindcss()
  ],
  server: {
    port: 5173,
    proxy: {
      '/auth': {
        target: 'http://127.0.0.1:3000',
        changeOrigin: true,
      },
      '/index': {
        target: 'http://127.0.0.1:3000',
        changeOrigin: true,
      },
      '/search': {
        target: 'http://127.0.0.1:3000',
        changeOrigin: true,
      },
      '/query': {
        target: 'http://127.0.0.1:3000',
        changeOrigin: true,
      },
      '/file': {
        target: 'http://127.0.0.1:3000',
        changeOrigin: true,
      },
      '/stats': {
        target: 'http://127.0.0.1:3000',
        changeOrigin: true,
      },
      '/repositories': {
        target: 'http://127.0.0.1:3000',
        changeOrigin: true,
      },
      '/settings': {
        target: 'http://127.0.0.1:3000',
        changeOrigin: true,
      },
      '/admin': {
        target: 'http://127.0.0.1:3000',
        changeOrigin: true,
      },
    },
  },
});
