import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// Serves /api/chat during `npm run dev` and `npm run preview` with the same handler Vercel runs,
// so the real model is used locally (reads OPENROUTER_* from .env).
function localApi(mode) {
  const attach = (server, load) => {
    Object.assign(process.env, loadEnv(mode, process.cwd(), ""));
    server.middlewares.use("/api/chat", async (req, res) => {
      let raw = "";
      for await (const chunk of req) raw += chunk;
      try {
        req.body = raw ? JSON.parse(raw) : null;
      } catch {
        req.body = null;
      }
      const out = {
        setHeader: (k, v) => res.setHeader(k, v),
        status(code) { res.statusCode = code; return out; },
        json(data) { res.setHeader("Content-Type", "application/json"); res.end(JSON.stringify(data)); },
      };
      try {
        const handler = (await load()).default;
        await handler(req, out);
      } catch (error) {
        console.error("[api/chat]", error);
        res.statusCode = 500;
        res.end("{}");
      }
    });
  };
  return {
    name: "local-api",
    configureServer(server) { attach(server, () => server.ssrLoadModule("/api/chat.js")); },
    configurePreviewServer(server) { attach(server, () => import(`${process.cwd()}/api/chat.js?${Date.now()}`)); },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), localApi(mode)],
}));
