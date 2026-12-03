"use client";

import { useEffect } from "react";
import { noteNativeLaunch } from "@/lib/review";

/**
 * Records a native iOS launch so the rating prompt can stay off the first
 * open. The prompt itself fires later, from a positive moment.
 */
export function ReviewPrompt() {
  useEffect(() => {
    noteNativeLaunch();
  }, []);
  return null;
}
