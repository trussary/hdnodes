import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "HDNodes — Software Product Studio & Bespoke Engineering",
    short_name: "HDNodes",
    description:
      "Software product studio & bespoke engineering company. Creator of Brio Class and VGEO.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#5c2e92",
    icons: [
      {
        src: "/brand/hdnodes-mark.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
