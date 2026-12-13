export function contentEvent(path: string) {
  const match = /^\/(projects|writing|lab|tools)\/([a-z0-9-]+)\/?$/.exec(path);
  if (!match) return;
  const [, section, slug] = match;
  const name =
    section === "projects"
      ? "project_view"
      : section === "writing"
        ? "article_view"
        : "demo_open";
  return { name, slug };
}

export function linkEvent(link: URL) {
  if (link.protocol === "mailto:") return "contact_click";
  if (link.protocol !== "https:") return;
  const host = link.hostname.replace(/^www\./, "");
  if (host === "github.com") return "github_click";
  if (host === "linkedin.com") return "linkedin_click";
}
