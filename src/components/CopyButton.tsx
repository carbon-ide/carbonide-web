"use client";

import { useEffect, useRef, useState } from "react";
import { installCommands } from "@/lib/copy";

export function CopyButton() {
  const [label, setLabel] = useState("Copy commands");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(installCommands);
      setLabel("Copied");
    } catch {
      const commands = document.getElementById("commands");
      if (commands) window.getSelection()?.selectAllChildren(commands);
      setLabel("Selected");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setLabel("Copy commands"), 1800);
  };
  return (
    <button type="button" className="btn" onClick={copy}>
      {label}
    </button>
  );
}
