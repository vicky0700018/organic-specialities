export const seo = (title: string, description: string) => ({
  meta: [
    { title: `${title} | Organic Specialities LLP` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} | Organic Specialities LLP` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
});
