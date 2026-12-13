"use client";

import { useEffect, useState } from "react";
import { PACK1_CODE_LINE, showPackCode } from "../lib/products.mjs";

/**
 * Rendered only when the pack page is built before the code ends.
 * The first paint matches that HTML. After 20 Dec 2026 New Zealand time,
 * the line is removed in the browser without a new build.
 */
export function PackCodeLine() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!showPackCode()) setVisible(false);
  }, []);

  if (!visible) return null;

  return (
    <p style={{ color: "#cbd5e1", marginTop: 0 }}>
      {PACK1_CODE_LINE}
    </p>
  );
}
