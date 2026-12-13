import { expect, it } from "vitest";
import { contentEvent, linkEvent } from "./analytics";

it("tracks content opens without counting listings", () => {
  expect(contentEvent("/projects/research-agent")).toEqual({
    name: "project_view",
    slug: "research-agent",
  });
  expect(contentEvent("/writing/ocr-resolution")?.name).toBe("article_view");
  expect(contentEvent("/lab/temperature")?.name).toBe("demo_open");
  expect(contentEvent("/tools/image-compressor")?.name).toBe("demo_open");
  expect(contentEvent("/writing")).toBeUndefined();
});

it("classifies contact links without including their destinations", () => {
  expect(linkEvent(new URL("mailto:test@example.org"))).toBe("contact_click");
  expect(linkEvent(new URL("https://github.com/heyvibhor"))).toBe(
    "github_click",
  );
  expect(linkEvent(new URL("https://www.linkedin.com/in/example"))).toBe(
    "linkedin_click",
  );
  expect(linkEvent(new URL("https://heyvibhor.com"))).toBeUndefined();
});
