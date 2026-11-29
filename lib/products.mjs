/**
 * Gumroad product URLs. An empty pack URL keeps the on-site waitlist.
 * The sampler is free (pay what you want) on the talkaphshop subdomain.
 * The on-site email form needs the TALKAPH_DB binding, so it is not offered
 * as a second way to get the sampler.
 */
export const PACK1_GUMROAD_URL = "";
export const SAMPLER_GUMROAD_URL = "https://talkaphshop.gumroad.com/l/10-phrases-filipino-family";

export const PACK1_GUMROAD_LABEL =
  "Buy on Gumroad — US$14.99 (launch week US$11.99 with code WAITLIST)";

export const SAMPLER_GUMROAD_LABEL = "Get it free on Gumroad";

export function gumroadCta(url) {
  const href = typeof url === "string" ? url.trim() : "";
  if (!href) return { mode: "form" };
  return { mode: "gumroad", href };
}
