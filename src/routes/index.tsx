import { createFileRoute } from "@tanstack/react-router";

// The home page is the static Neev Guide page (kept as plain HTML so its SEO, schema and
// GEO tags are served exactly as written). The other five pages live in /public as
// folder/index.html files and are served as static assets.
import homeHtml from "../static/home.html?raw";

export const Route = createFileRoute("/")({
  server: {
    handlers: {
      GET: () =>
        new Response(homeHtml, {
          headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=300" },
        }),
    },
  },
});
