import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig({
  plugins: [
    react(),
    {
      name: "version-page-dev-routes",
      configureServer(server) {
        server.middlewares.use((request, _response, next) => {
          if (
            "url" in request &&
            typeof request.url === "string" &&
            /^\/v[12](?:\.html|\/)?(?:\?|$)/.test(request.url)
          )
            request.url = "/index.html";
          next();
        });
      },
    },
  ],
  build: { assetsInlineLimit: 0, manifest: true },
  appType: "mpa",
});
