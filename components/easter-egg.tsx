"use client";

import { useEffect } from "react";

import { consoleMessage } from "@/lib/data";

export function EasterEgg() {
  useEffect(() => {
    console.info(consoleMessage);
  }, []);

  return null;
}
