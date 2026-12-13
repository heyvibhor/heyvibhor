import { Temperature } from "@/components/temperature";
import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import { notFound } from "next/navigation";
import Link from "next/link";
import { sections, type Section } from "@/config/site";
import { allEntries, entries } from "@/lib/content";
import { WaveControl } from "@/components/wave-control";

type Params = { section: Section; slug: string };
type Props = { params: Promise<Params> };
export function generateStaticParams() {
  return allEntries().map(({ section, slug }) => ({ section, slug }));
}
function find({ section, slug }: Params) {
  if (!Object.hasOwn(sections, section)) notFound();
  return entries(section).find((item) => item.slug === slug) ?? notFound();
}
export async function generateMetadata({ params }: Props) {
  const path = await params;
  const { title, description } = find(path);
  return {
    title,
    description,
    alternates: { canonical: `/${path.section}/${path.slug}` },
  };
}
export default async function Page({ params }: Props) {
  const path = await params;
  const item = find(path);
  const { default: Content } = await evaluate(item.body, runtime);
  return (
    <article className="py-16 mx-auto max-w-3xl">
      <Link href={"/" + path.section} className="label">
        ← {sections[path.section][0]}
      </Link>
      <h1 className="my-8">{item.title}</h1>
      {item.publishedAt && <time className="label">{item.publishedAt}</time>}
      <div className="prose">
        <Content components={{ WaveControl, Temperature }} />
      </div>
    </article>
  );
}
