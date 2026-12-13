const APEX_HOST = "talkaph.com";
const WWW_HOST = "www.talkaph.com";

export function requestHostname(request) {
  const raw = request.headers.get("host") || new URL(request.url).host;
  return raw.split(":")[0].toLowerCase();
}

/**
 * Permanent redirect from www.talkaph.com to https://talkaph.com.
 * Path and query are preserved. Other hosts (apex, workers.dev) pass through.
 * Returns null when the request should continue.
 */
export function wwwRedirect(request) {
  if (requestHostname(request) !== WWW_HOST) return null;
  const url = new URL(request.url);
  url.protocol = "https:";
  url.hostname = APEX_HOST;
  url.port = "";
  return Response.redirect(url.toString(), 301);
}
