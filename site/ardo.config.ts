import { defineArdoConfig } from "ardo/config"

export default defineArdoConfig({
  title: "Kerameikos",
  description:
    "Marks, small versions, lockups, palette, and typeface of the products with ancient-Greek names.",
  siteUrl: "https://kerameikos.design",
  metadata: { image: "/og-image.png", ogType: "website", twitterCard: "summary_large_image" },
  project: {
    name: "Kerameikos",
    repository: "https://github.com/sebastian-software/kerameikos",
  },
  sidebar: { sectionOrder: ["guide", "marks"] },
  // The pages link to the files tools/build-site.py puts into public/; a missing one is an error.
  linkCheck: { level: "error" },
})
