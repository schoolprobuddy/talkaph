/** Klook affiliate id. Change it here and every guide link follows. */
export const KLOOK_AID = "125678";

export const AFFILIATE_DISCLOSURE =
  "Some links are affiliate links; we may earn a small commission at no extra cost to you.";

/**
 * Append aid to a Klook page URL. Uses & when the page already has a query.
 * @param {string} pageUrl
 */
export function klookUrl(pageUrl) {
  const url = new URL(pageUrl);
  url.searchParams.set("aid", KLOOK_AID);
  return url.toString();
}

/** Destination pages confirmed on klook.com. No activity ids. */
export const KLOOK = {
  manila: klookUrl("https://www.klook.com/en-PH/destination/c96-manila/"),
  cebu: klookUrl("https://www.klook.com/en-PH/destination/c97-cebu/"),
  iloilo: klookUrl("https://www.klook.com/en-PH/destination/c481-iloilo/"),
  bacolod: klookUrl("https://www.klook.com/en-PH/destination/c480-bacolod/"),
  bohol: klookUrl("https://www.klook.com/en-PH/destination/c144-bohol/"),
};
