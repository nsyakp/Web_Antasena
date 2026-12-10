"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function RefreshOnFocus() {
  const router = useRouter();

  useEffect(() => {
    let wasBackgrounded = false;
    let lastRefresh = 0;

    const refresh = () => {
      if (!wasBackgrounded || document.visibilityState !== "visible") return;
      wasBackgrounded = false;
      if (Date.now() - lastRefresh < 1000) return;
      lastRefresh = Date.now();
      router.refresh();
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        wasBackgrounded = true;
      } else {
        refresh();
      }
    };
    const onBlur = () => {
      wasBackgrounded = true;
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("blur", onBlur);
    window.addEventListener("focus", refresh);
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("focus", refresh);
    };
  }, [router]);

  return null;
}
