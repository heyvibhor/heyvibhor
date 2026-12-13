import { ImageResponse } from "next/og";
import { keys, sections, site } from "@/config/site";
import { tools } from "@/config/tools";
import { allEntries } from "@/lib/content";

export const dynamic = "force-static";
export const dynamicParams = false;

function cards() {
  return [
    { path: "home", title: site.name, label: site.role },
    ...keys.map((key) => ({
      path: key,
      title: sections[key][0],
      label: site.name,
    })),
    { path: "tools", title: "Tools", label: site.name },
    ...tools.map((tool) => ({
      path: "tools/" + tool.slug,
      title: tool.title,
      label: "Tools",
    })),
    ...allEntries().map((entry) => ({
      path: entry.section + "/" + entry.slug,
      title: entry.title,
      label: sections[entry.section][0],
    })),
  ];
}

export function generateStaticParams() {
  return cards().map(({ path }) => ({ path: path.split("/") }));
}

export async function GET(
  _: Request,
  { params }: { params: Promise<{ path: string[] }> },
) {
  const { path } = await params;
  const card = cards().find((item) => item.path === path.join("/"));
  if (!card) return new Response(null, { status: 404 });
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        padding: 72,
        background: "#faf9f6",
        color: "#191916",
        justifyContent: "space-between",
      }}
    >
      <svg
        width="1200"
        height="630"
        viewBox="0 0 1200 630"
        style={{ position: "absolute", top: 0, left: 0 }}
      >
        <circle cx="978" cy="295" r="128" fill="#ff5017" />
        <path
          d="M610 630L917 322L980 380L1095 222L1200 330V630Z"
          fill="#191916"
        />
        <path
          d="M720 630L917 322L890 427L914 413L836 547ZM980 380L1095 222L1047 359L1084 341L873 630Z"
          fill="#faf9f6"
        />
      </svg>
      <div
        style={{
          display: "flex",
          fontSize: 29,
          letterSpacing: 3,
          textTransform: "uppercase",
        }}
      >
        {card.label}
      </div>
      <div
        style={{
          display: "flex",
          width: 740,
          fontSize: card.title.length > 32 ? 66 : 88,
          fontWeight: 700,
          lineHeight: 1.06,
          letterSpacing: -3,
        }}
      >
        {card.title}
      </div>
      <div style={{ display: "flex", fontSize: 34 }}>heyvibhor.com</div>
    </div>,
    { width: 1200, height: 630 },
  );
}
