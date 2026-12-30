"use client";

import { useEffect } from "react";
import { startLanding } from "@/lib/landing";

/** Brings the server-rendered page to life: the demo, its shell, the penguin and the mode button. */
export function LandingBehaviour() {
  useEffect(() => startLanding(), []);
  return null;
}
