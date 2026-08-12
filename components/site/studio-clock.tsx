"use client";

import { useEffect, useState } from "react";

/**
 * Live local time for a studio. Renders an em dash on the server so the
 * markup is stable, then fills in after mount — a clock is genuinely
 * client-only state, so there is nothing correct to prerender.
 */
export function StudioClock({
  utcOffset,
  tz,
}: {
  utcOffset: number;
  tz: string;
}) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const read = () => {
      const now = new Date();
      const utc = now.getTime() + now.getTimezoneOffset() * 60_000;
      const local = new Date(utc + utcOffset * 3_600_000);
      setTime(
        `${String(local.getHours()).padStart(2, "0")}:${String(
          local.getMinutes(),
        ).padStart(2, "0")}`,
      );
    };
    read();
    const id = setInterval(read, 20_000);
    return () => clearInterval(id);
  }, [utcOffset]);

  return (
    <span
      className="font-mono text-[0.6875rem] tracking-[0.14em] text-ash-dim tabular-nums"
      suppressHydrationWarning
    >
      {time ?? "—:—"} {tz}
    </span>
  );
}
