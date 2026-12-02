import { createFileRoute } from "@tanstack/react-router";
import html from "../static/opc-vs-ppc-cement.html?raw";

export const Route = createFileRoute("/opc-vs-ppc-cement")({
  server: {
    handlers: {
      GET: () =>
        new Response(html, {
          headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=300" },
        }),
    },
  },
});
