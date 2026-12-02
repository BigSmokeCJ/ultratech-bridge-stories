import { createFileRoute } from "@tanstack/react-router";
import { UltratechLanding } from "@/components/ultratech-landing";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "UltraTech Cement | Strength behind every tomorrow" },
      {
        name: "description",
        content:
          "Discover UltraTech Cement—cement solutions for homes, cities and infrastructure, built for what comes next.",
      },
      { property: "og:title", content: "UltraTech Cement | Strength behind every tomorrow" },
      {
        property: "og:description",
        content:
          "Explore UltraTech cement families and the strength behind homes, cities and infrastructure.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: UltratechLanding,
});
