import { existsSync, readdirSync, readFileSync } from "node:fs";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// every folder in public/ports with an index.html, and whether it holds a real
// game yet or still the placeholder
const PORTS = "public/ports";
const ports = Object.fromEntries(
  (existsSync(PORTS) ? readdirSync(PORTS) : [])
    .filter((name) => existsSync(`${PORTS}/${name}/index.html`))
    .map((name) => [name, !readFileSync(`${PORTS}/${name}/index.html`, "utf8").includes("port-placeholder")]),
);

// the dev server doesn't open index.html for folders in public/, unlike the real host
const portPages: Plugin = {
  name: "port-pages",
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const [, name, slash, query = ""] = req.url?.match(/^\/ports\/([\w-]+)(\/?)(\?.*)?$/) ?? [];
      if (!name || !(name in ports)) return next();
      if (!slash) return void res.writeHead(302, { location: `/ports/${name}/${query}` }).end();
      req.url = `/ports/${name}/index.html${query}`;
      next();
    });
  },
};

export default defineConfig({
  plugins: [react(), tailwindcss(), portPages],
  define: { __PORTS__: JSON.stringify(ports) },
});
