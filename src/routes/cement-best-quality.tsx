import { createFileRoute } from "@tanstack/react-router";
import html from "../static/cement-best-quality.html?raw";

export const Route = createFileRoute("/cement-best-quality")({
  server: {
    handlers: {
      GET: () =>
        new Response(html, {
          headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=300" },
        }),
    },
  },
});
