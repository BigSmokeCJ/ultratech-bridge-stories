import { createFileRoute } from "@tanstack/react-router";
import html from "../static/get-in-touch.html?raw";

export const Route = createFileRoute("/get-in-touch")({
  server: {
    handlers: {
      GET: () =>
        new Response(html, {
          headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=300" },
        }),
    },
  },
});
