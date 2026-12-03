import { createFileRoute } from "@tanstack/react-router";
import html from "../static/products.html?raw";

export const Route = createFileRoute("/products")({
  server: {
    handlers: {
      GET: () =>
        new Response(html, {
          headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=300" },
        }),
    },
  },
});
