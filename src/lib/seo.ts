/** Public address, without a trailing slash. Also written in public/robots.txt. */
export const SITE_URL = "https://carloshenriqr-portifolio-carlos.carloshenriqueramos41.workers.dev";

export function pageMeta({ title, description }: { title: string; description: string }) {
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}
