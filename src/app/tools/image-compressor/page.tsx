import { pageMetadata, Schema } from "@/lib/seo";
import Link from "next/link";
import { LockKeyhole } from "lucide-react";
import { tools } from "@/config/tools";
import { Compressor } from "./compressor";
const tool = tools.find((item) => item.slug === "image-compressor")!;
export const metadata = pageMetadata(
  "/tools/" + tool.slug,
  tool.title,
  tool.description,
);
export default function Page() {
  return (
    <section className="mx-auto py-12 max-w-5xl">
      <Schema path={"/tools/" + tool.slug} title={tool.title} />
      <Link className="label" href="/tools">
        ← Tools
      </Link>
      <h1 className="mt-6 mb-4 text-[clamp(2.5rem,5vw,4rem)]">
        {tool.title}
        <span>.</span>
      </h1>
      <p className="muted flex items-center gap-2 mb-8">
        <LockKeyhole size={16} />
        Your image stays on this device.
      </p>
      <Compressor />
      <div className="mt-9 flex flex-wrap justify-between gap-4 text-sm">
        <Link
          className="underline underline-offset-4"
          href="/writing/image-compression"
        >
          Why can a file get bigger?
        </Link>
        <Link href="/projects/image-compressor">Behind the tool ↗</Link>
      </div>
    </section>
  );
}
