import { pageMetadata, Schema } from "@/lib/seo";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { keys, sections, type Section } from "@/config/site";
import { entries } from "@/lib/content";

type Props = { params: Promise<{ section: Section }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return keys.map((section) => ({ section }));
}
export async function generateMetadata({ params }: Props) {
  const { section } = await params;
  const [title, description] = sections[section];
  return pageMetadata("/" + section, title, description);
}
export default async function Collection({ params }: Props) {
  const { section } = await params;
  const items = entries(section);
  return (
    <section className="py-16">
      <Schema path={"/" + section} />
      <h1>{sections[section][0]}</h1>
      <p className="intro mt-5 mb-12">{sections[section][1]}</p>
      {items.length === 0 ? (
        <div className="border-t py-8">
          Nothing published here yet.{" "}
          <Link className="underline" href="/writing">
            Browse writing
          </Link>
        </div>
      ) : (
        items.map((item, i) => (
          <Link
            className="row"
            key={item.slug}
            href={`/${section}/${item.slug}`}
          >
            <span className="label">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <strong>{item.title}</strong>
              <p className="mt-2 muted">{item.description}</p>
            </div>
            <ArrowUpRight />
          </Link>
        ))
      )}
    </section>
  );
}
