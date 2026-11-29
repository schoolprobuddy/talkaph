/**
 * Gumroad product URLs. Leave these empty until the products exist.
 * A non-empty URL replaces the on-site email form with a link.
 */
export const PACK1_GUMROAD_URL = "";
export const SAMPLER_GUMROAD_URL = "";

export const PACK1_GUMROAD_LABEL =
  "Buy on Gumroad — US$14.99 (launch week US$11.99 with code WAITLIST)";

export function gumroadCta(url) {
  const href = typeof url === "string" ? url.trim() : "";
  if (!href) return { mode: "form" };
  return { mode: "gumroad", href };
}
