/**
 * Gumroad product URLs.
 * The sampler is free (pay what you want) on the talkaphshop subdomain.
 * The on-site email form needs the TALKAPH_DB binding, so it is not offered
 * as a second way to get the sampler. The pack page still posts kind
 * "waitlist" for people who want news of later packs.
 */
export const PACK1_GUMROAD_URL = "https://talkaphshop.gumroad.com/l/meet-the-filipino-family";
export const SAMPLER_GUMROAD_URL = "https://talkaphshop.gumroad.com/l/10-phrases-filipino-family";

export const PACK1_GUMROAD_LABEL = "Get Pack 1";
export const PACK1_PRICE_LABEL = "US$14.99";
export const PACK1_CODE_LINE = "Use code WAITLIST for US$3 off until 20 Dec.";

/**
 * First instant the code is no longer shown: 21 Dec 2026 00:00 in New Zealand.
 * December is NZDT, so that midnight is UTC+13. The line stays through the
 * end of 20 Dec 2026 New Zealand time.
 */
export const PACK1_CODE_ENDS_AT = "2026-12-21T00:00:00+13:00";

export const SAMPLER_GUMROAD_LABEL = "Get it free on Gumroad";

export function showPackCode(now = Date.now()) {
  const ms = now instanceof Date ? now.getTime() : new Date(now).getTime();
  return ms < Date.parse(PACK1_CODE_ENDS_AT);
}

export function gumroadCta(url) {
  const href = typeof url === "string" ? url.trim() : "";
  if (!href) return { mode: "form" };
  return { mode: "gumroad", href };
}
