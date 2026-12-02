import { createFileRoute } from "@tanstack/react-router";
import html from "../static/best-waterproofing-for-concrete-slab.html?raw";

export const Route = createFileRoute("/best-waterproofing-for-concrete-slab")({
  server: {
    handlers: {
      GET: () =>
        new Response(html, {
          headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=300" },
        }),
    },
  },
});
