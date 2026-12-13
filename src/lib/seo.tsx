import type { Metadata } from "next";
import { site, profile, sections } from "@/config/site";

const person = {
  "@type": "Person",
  "@id": site.url + "/#person",
  name: site.name,
  jobTitle: site.role,
  url: site.url + "/",
  sameAs: [profile.github, profile.linkedin],
};

function preview(path: string) {
  return site.url + "/share" + (path === "/" ? "/home" : path);
}

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  publishedAt?: string,
): Metadata {
  const url = site.url + path;
  const image = { url: preview(path), width: 1200, height: 630, alt: title };
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      images: [image],
      ...(path.startsWith("/writing/")
        ? { type: "article", publishedTime: publishedAt, authors: [person.url] }
        : { type: "website" }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

const labels: Record<string, string> = {
  ...Object.fromEntries(
    Object.entries(sections).map(([key, [title]]) => [key, title]),
  ),
  tools: "Tools",
};

export function Schema({
  path = "/",
  title,
  description,
  publishedAt,
}: {
  path?: string;
  title?: string;
  description?: string;
  publishedAt?: string;
}) {
  const [section, slug] = path.slice(1).split("/");
  const url = site.url + path;
  const data = !section
    ? [person]
    : [
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { name: "Home", item: person.url },
            { name: labels[section], item: site.url + "/" + section },
            ...(slug ? [{ name: title, item: url }] : []),
          ].map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            ...item,
          })),
        },
        ...(section === "writing" && slug
          ? [
              {
                "@type": "Article",
                headline: title,
                description,
                author: person,
                datePublished: publishedAt,
                image: preview(path),
                mainEntityOfPage: url,
              },
            ]
          : []),
      ];
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": data,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
