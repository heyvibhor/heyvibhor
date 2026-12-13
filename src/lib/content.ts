import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { parse } from "yaml";
import { z } from "zod";
import { keys, type Section } from "../config/site";

const metadata = z
  .object({
    title: z.string().trim().min(1),
    description: z.string().trim().min(1),
    publishedAt: z.iso.date().optional(),
    draft: z.boolean().default(false),
  })
  .strict();

export function parseEntry(raw: string, slug: string) {
  z.string()
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/)
    .parse(slug);
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(raw);
  if (!match) throw new Error("Missing front matter for " + slug);
  return {
    ...metadata.parse(parse(match[1])),
    slug,
    body: raw.slice(match[0].length),
  };
}

export function entries(section: Section) {
  const dir = path.join(process.cwd(), "content", section);
  return readdirSync(dir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      try {
        return parseEntry(
          readFileSync(path.join(dir, file), "utf8"),
          file.slice(0, -4),
        );
      } catch (cause) {
        throw new Error("Invalid content: " + section + "/" + file, { cause });
      }
    })
    .filter((item) => !item.draft)
    .sort(
      (a, b) =>
        (b.publishedAt ?? "").localeCompare(a.publishedAt ?? "") ||
        a.slug.localeCompare(b.slug),
    );
}
export function allEntries() {
  return keys.flatMap((section) =>
    entries(section).map((entry) => ({ ...entry, section })),
  );
}
