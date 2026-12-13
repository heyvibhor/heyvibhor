import { tools } from "@/config/tools";
import { site, keys } from "@/config/site";
import { allEntries } from "@/lib/content";
export default function sitemap() {
  return [
    "",
    ...keys,
    "tools",
    ...tools.map((tool) => "tools/" + tool.slug),
    ...allEntries().map((item) => item.section + "/" + item.slug),
  ].map((path) => ({ url: site.url + "/" + path }));
}
