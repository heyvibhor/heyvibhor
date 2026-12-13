import { expect, it } from "vitest";
import { allEntries, parseEntry } from "./content";
const source = "---\ntitle: Example\ndescription: Sample\n---\nBody";
it("separates metadata from the MDX body", () => {
  expect(parseEntry(source, "article")).toMatchObject({
    title: "Example",
    body: "Body",
    draft: false,
  });
});
it("rejects invalid slugs and missing metadata", () => {
  expect(() => parseEntry(source, "bad slug")).toThrow();
  expect(() => parseEntry("Body", "article")).toThrow();
  expect(() =>
    parseEntry(source.replace("description", "descripton"), "article"),
  ).toThrow();
});
it("validates all collections and excludes drafts", () => {
  for (const entry of allEntries()) expect(entry.draft).toBe(false);
});
