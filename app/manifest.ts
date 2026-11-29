import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Banana Leaf Highland Restaurant — Annamalai Nagar, Trichy",
    short_name: "Banana Leaf",
    description:
      "Family restaurant at 2, Karur Bypass Rd, Annamalai Nagar, Trichy 620018. Non-veg meals & biryani. Call 0431 422 0198.",
    start_url: "/",
    display: "standalone",
    background_color: "#FBF5E6",
    theme_color: "#12301A",
    icons: [{ src: "/images/hero.jpg", sizes: "any", type: "image/jpeg" }],
  };
}
