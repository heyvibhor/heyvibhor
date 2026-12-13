"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { contentEvent, linkEvent } from "@/lib/analytics";

const preference = "analytics-consent";
type Choice = "yes" | "no";

declare global {
  interface Window {
    dataLayer?: IArguments[];
  }
}

function clearCookies(id: string) {
  for (const cookie of ["_ga", "_ga_" + id.slice(2)]) {
    document.cookie = cookie + "=; Max-Age=0; Path=/; Domain=heyvibhor.com";
    document.cookie = cookie + "=; Max-Age=0; Path=/";
  }
}

function gtag(...args: unknown[]): void;
function gtag() {
  // Google's command queue expects an arguments object.
  // eslint-disable-next-line prefer-rest-params
  (window.dataLayer ??= []).push(arguments);
}

function Tracking({ id }: { id: string }) {
  const path = usePathname();
  useEffect(() => {
    gtag("js", new Date());
    // Enhanced measurement handles page views on history changes.
    gtag("config", id, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    function clicked(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const anchor = event.target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      const name = linkEvent(new URL(anchor.href));
      if (name) gtag("event", name);
    }
    document.addEventListener("click", clicked, true);
    return () => document.removeEventListener("click", clicked, true);
  }, [id]);

  useEffect(() => {
    const event = contentEvent(path);
    if (event) gtag("event", event.name, { content_id: event.slug });
  }, [path]);

  return <Script src={"https://www.googletagmanager.com/gtag/js?id=" + id} />;
}

export function Analytics({ id }: { id: string }) {
  const [choice, setChoice] = useState<Choice>();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!["heyvibhor.com", "www.heyvibhor.com"].includes(location.hostname))
      return;
    function restore() {
      try {
        const saved = localStorage.getItem(preference);
        if (saved === "yes" || saved === "no") {
          setChoice(saved);
          return;
        }
      } catch {
        // Browsers may block storage.
      }
      setOpen(true);
    }
    restore();
    function sync(event: StorageEvent) {
      if (event.key === preference || event.key === null) location.reload();
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  function choose(next: Choice) {
    try {
      localStorage.setItem(preference, next);
    } catch {
      // The choice applies to this page session only.
    }
    if (choice === "yes" && next === "no") {
      clearCookies(id);
      location.reload();
      return;
    }
    setChoice(next);
    setOpen(false);
  }

  return (
    <>
      {choice === "yes" && <Tracking id={id} />}
      {choice && (
        <button className="cursor-pointer" onClick={() => setOpen(true)}>
          Cookie settings
        </button>
      )}
      {open && (
        <aside
          aria-label="Analytics cookies"
          className="fixed bottom-4 left-4 right-4 z-50 mx-auto flex max-w-3xl flex-wrap items-center gap-3 rounded-xl border border-[var(--line)] bg-[var(--paper)] p-4 text-sm text-[var(--ink)] shadow-lg"
        >
          <p className="flex-1 basis-72">
            May I use Google Analytics cookies to see which pages people visit
            and which links they click? You can change this in the footer.
          </p>
          {(["no", "yes"] as const).map((value) => (
            <button
              key={value}
              className="cursor-pointer rounded-lg border px-3 py-2 hover:underline"
              onClick={() => choose(value)}
            >
              {value === "yes" ? "Allow" : "Decline"}
            </button>
          ))}
        </aside>
      )}
    </>
  );
}
