import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { Storefront } from "@/components/storefront";
import hero from "@/assets/hero.asset.json";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  validateSearch: z.object({ category: z.string().optional() }),
  head: () => ({ meta: [
    { title: "BINKA HOME — Sculptural Candles, Thoughtfully Made" },
    { name: "description", content: "Hand-poured in London. Discover sculptural coconut wax candles, botanical room sprays and thoughtful gifts for a slower kind of living." },
    { property: "og:title", content: "BINKA HOME — A slower kind of glow" },
    { property: "og:description", content: "Sculptural & botanical coconut wax candles, hand-poured in London." },
    { property: "og:type", content: "website" },
    { property: "og:image", content: hero.url },
    { name: "twitter:image", content: hero.url },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

// IMPORTANT: Replace this placeholder. See ./README.md for routing conventions.
function Index() {
  const { category } = Route.useSearch();
  const navigate = Route.useNavigate();
  return <Storefront category={category ?? "All Creations"} onCategory={(value) => navigate({ search: value === "All Creations" ? {} : { category: value } })} />;
}
