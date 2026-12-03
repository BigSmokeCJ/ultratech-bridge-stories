import { createFileRoute } from "@tanstack/react-router";
import html from "../static/home-building-guide.html?raw";

export const Route = createFileRoute("/home-building-guide")({
  server: {
    handlers: {
      GET: () =>
        new Response(html, {
          headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=300" },
        }),
    },
  },
});
