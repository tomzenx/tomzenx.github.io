import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Tommy Truong — Product Designer",
    short_name: "Tommy Truong",
    description: "Product designer, currently at Cisco Systems.", // COPY: M-2 pending Tommy
    start_url: "/",
    display: "standalone",
    // Mirror `quiet-canvas` (manifest can't read CSS vars).
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [
      { src: "/favicon.ico", sizes: "any", type: "image/x-icon" },
    ],
  };
}
