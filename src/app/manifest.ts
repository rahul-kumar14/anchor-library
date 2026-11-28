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
        src: "/images/anchor-logo.jpg",
        sizes: "512x512",
        type: "image/jpeg",
        purpose: "any",
      },
      {
        src: "/images/anchor-logo.jpg",
        sizes: "512x512",
        type: "image/jpeg",
        purpose: "maskable",
      },
    ],
  }
}
