import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Tommy Truong — Portfolio",
    short_name: "Tommy Truong",
    description:
      "Product designer helping founders and venture-backed teams turn complex ideas into experiences people remember.",
    start_url: "/",
    display: "standalone",
    background_color: "#111111",
    theme_color: "#c8a96e",
    icons: [
      { src: "/favicon.ico", sizes: "any", type: "image/x-icon" },
    ],
  };
}
