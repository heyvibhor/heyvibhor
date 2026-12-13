import { pageMetadata, Schema } from "@/lib/seo";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { profile, site, sections } from "@/config/site";
import { entries } from "@/lib/content";
import { ProjectCover } from "@/components/project-cover";

export const metadata = pageMetadata(
  "/",
  site.name + ", " + site.role,
  site.description,
);
function Heading({
  title,
  href,
  label,
}: {
  title: string;
  href: string;
  label: string;
}) {
  return (
    <div className="heading">
      <h2>{title}</h2>
      <Link className="action" href={href}>
        {label}
        <ArrowRight size={16} />
      </Link>
    </div>
  );
}
export default function Home() {
  const featured = [
    {
      item: entries("projects").find((p) => p.slug === "image-compressor"),
      href: "/tools/image-compressor",
      label: "Browser tool",
    },
    {
      item: entries("lab").find((p) => p.slug === "temperature"),
      href: "/lab/temperature",
      label: "Token probabilities",
    },
  ];
  return (
    <>
      <Schema />
      <section className="hero">
        <div className="copy">
          <p className="eyebrow">{site.role}</p>
          <h1>
            {site.name}
            <span>.</span>
          </h1>
          <p className="intro">{profile.introduction}</p>
          <div className="actions">
            <a href="#work" className="button">
              View work <ArrowDown size={17} />
            </a>
            <a href={profile.github} className="action" rel="me">
              GitHub <ArrowUpRight size={17} />
            </a>
            <a href={profile.linkedin} className="action" rel="me">
              LinkedIn <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
        <Image
          src="/summit.webp"
          className="summit"
          alt=""
          width={1536}
          height={1024}
          preload
          unoptimized
        />
      </section>
      <section className="block-section" id="work">
        <Heading title="Selected work" href="/projects" label="All projects" />
        <div className="grid gap-8 sm:grid-cols-2">
          {featured.map(
            ({ item, href, label }) =>
              item && (
                <Link className="project" key={href} href={href}>
                  <ProjectCover slug={item.slug} />
                  <span className="label uppercase">{label}</span>
                  <h3>
                    {item.title} <ArrowUpRight size={20} />
                  </h3>
                  <p className="muted">{item.description}</p>
                </Link>
              ),
          )}
        </div>
      </section>
      {(["writing", "lab"] as const).map((key) => (
        <section className="block-section" key={key}>
          <Heading
            title={sections[key][0]}
            href={"/" + key}
            label={key === "lab" ? "All experiments" : "All writing"}
          />
          {entries(key)
            .filter(
              (item) =>
                !featured.some(
                  (card) => card.href === "/" + key + "/" + item.slug,
                ),
            )
            .slice(0, 3)
            .map((item) => (
              <Link
                key={item.slug}
                className="feature"
                href={`/${key}/${item.slug}`}
              >
                <div>
                  <h3>{item.title}</h3>
                  <p className="muted">{item.description}</p>
                </div>
                <ArrowUpRight />
              </Link>
            ))}
        </section>
      ))}
      <section className="block-section" id="experience">
        <h2 className="mb-8">Experience</h2>
        <ul className="experience">
          {profile.roles.map(([company, role, time, logo]) => (
            <li key={company}>
              <span className="company-logo">
                <Image
                  src={`/companies/${logo}`}
                  alt=""
                  width={40}
                  height={40}
                  unoptimized
                />
              </span>
              <strong>{company}</strong>
              <span className="muted">{role}</span>
              <span className="label">{time}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
