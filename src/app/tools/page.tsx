import { pageMetadata, Schema } from "@/lib/seo";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { tools } from "@/config/tools";
export const metadata = pageMetadata(
  "/tools",
  "Tools",
  "Browser tools that process your files locally.",
);
export default function Tools() {
  return (
    <section className="py-16">
      <Schema path="/tools" />
      <h1>
        Tools<span>.</span>
      </h1>
      <p className="intro mt-5 mb-12">
        Small utilities that run on your device. No account required.
      </p>
      {tools.map((tool, index) => (
        <Link className="row" key={tool.slug} href={"/tools/" + tool.slug}>
          <span className="label">{String(index + 1).padStart(2, "0")}</span>
          <div>
            <strong>{tool.title}</strong>
            <p className="muted mt-2">{tool.description}</p>
          </div>
          <ArrowUpRight />
        </Link>
      ))}
    </section>
  );
}
