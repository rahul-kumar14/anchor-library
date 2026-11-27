import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Anchor Library — Online Books & Virtual Study Rooms",
    short_name: "Anchor Library",
    description:
      "Read Hindi and English books, keep your notes, and focus together in camera-free virtual study rooms.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFBF0",
    theme_color: "#D97706",
    orientation: "portrait-primary",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/icon.svg",
        sizes: "512x512",
        type: "image/svg+xml",
        purpose: "maskable",
      },
    ],
  }
}
