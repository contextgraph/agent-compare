"use client";

import { useEffect, useState } from "react";

function beacon(payload: { type: "feedback"; path: string; helpful: boolean } | { type: "outbound"; path: string; href: string }) {
  const body = new Blob([JSON.stringify(payload)], { type: "application/json" });
  if (navigator.sendBeacon("/api/feedback", body)) return;
  void fetch("/api/feedback", { method: "POST", body, keepalive: true, credentials: "omit" });
}

export function PageSignals({ path }: { path: string }) {
  const [thanks, setThanks] = useState(false);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const anchor = (event.target as Element | null)?.closest?.("a");
      if (!anchor) return;
      let url: URL;
      try {
        url = new URL(anchor.href);
      } catch {
        return;
      }
      if (url.protocol !== "https:") return;
      if (url.origin === window.location.origin) return;
      beacon({ type: "outbound", path, href: url.toString() });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [path]);

  if (thanks) return <p className="helpful">thanks</p>;

  return (
    <p className="helpful">
      did this help?{" "}
      <button
        type="button"
        onClick={() => {
          beacon({ type: "feedback", path, helpful: true });
          setThanks(true);
        }}
      >
        yes
      </button>
      {" / "}
      <button
        type="button"
        onClick={() => {
          beacon({ type: "feedback", path, helpful: false });
          setThanks(true);
        }}
      >
        no
      </button>
    </p>
  );
}
