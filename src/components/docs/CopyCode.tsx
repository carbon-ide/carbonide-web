"use client";

import { useEffect, useRef, useState } from "react";

export function CopyCode({ code }: { code: string }) {
  const [label, setLabel] = useState("copy");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setLabel("copied");
    } catch {
      setLabel("not copied");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setLabel("copy"), 1800);
  };
  return (
    <button type="button" onClick={copy} aria-live="polite">
      {label}
    </button>
  );
}
