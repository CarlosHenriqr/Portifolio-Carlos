/** Public address, without a trailing slash. The only place to change when the domain changes. */
export const SITE_URL = "https://carloshenriqr-portifolio-carlos.carloshenriqueramos41.workers.dev";

const shareImage = {
  url: `${SITE_URL}/og.png`,
  width: "1200",
  height: "627",
  alt: "Carlos Henrique, Full-Stack Developer · PHP and JavaScript/TypeScript, next to his black and white portrait.",
};

export function pageHead({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: `/${string}`;
}) {
  const url = `${SITE_URL}${path}`;

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:image", content: shareImage.url },
      { property: "og:image:width", content: shareImage.width },
      { property: "og:image:height", content: shareImage.height },
      { property: "og:image:alt", content: shareImage.alt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: shareImage.url },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
