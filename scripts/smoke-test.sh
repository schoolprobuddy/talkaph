#!/usr/bin/env bash
# Read-only HTTP checks against a static preview or the live site.
#   bash scripts/smoke-test.sh http://127.0.0.1:8787
#   bash scripts/smoke-test.sh https://talkaph.<subdomain>.workers.dev
#   bash scripts/smoke-test.sh https://talkaph.com
set -u
BASE="${1:-http://127.0.0.1:8787}"
BASE="${BASE%/}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
pass=0
fail=0

check() { # path expected_status [content_type_substring]
  local res code ctype
  res=$(curl -s -o /dev/null -w "%{http_code} %{content_type}" "$BASE$1")
  code=${res%% *}
  ctype=${res#* }
  if [ "$code" = "$2" ] && { [ -z "${3:-}" ] || [[ "$ctype" == *"$3"* ]]; }; then
    echo "PASS $1 -> $code $ctype"
    pass=$((pass+1))
  else
    echo "FAIL $1 -> $code $ctype (wanted $2 ${3:-})"
    fail=$((fail+1))
  fi
}

check_header() { # path header-name expected-substring
  local got
  got=$(curl -s -D - -o /dev/null "$BASE$1" | tr -d '\r' | awk -v h="$2" 'BEGIN{IGNORECASE=1} tolower($0) ~ "^"tolower(h)":" { sub(/^[^:]+:[ \t]*/,""); print; exit }')
  if [[ "$got" == *"$3"* ]]; then
    echo "PASS $1 $2 contains $3"
    pass=$((pass+1))
  else
    echo "FAIL $1 $2=$got (wanted *$3*)"
    fail=$((fail+1))
  fi
}

# Public pages, private recording tools, and the not-found shell.
PAGES=(
  /
  /about
  /blog
  /blog/tagalog-phrases-for-tourists
  /blog/tagalog-phrases-for-ofw-families
  /blog/cebuano-phrases-for-cebu-trip
  /blog/ilonggo-phrases-iloilo-bacolod
  /blog/tagalog-christmas-phrases
  /blog/tagalog-new-year-phrases
  /contact
  /free/meeting-the-filipino-family
  /packs/meet-the-filipino-family
  /contribute
  /learn
  /learn/cebuano
  /learn/ilonggo
  /learn/tagalog
  /privacy
  /record
  /record-cebuano
  /record-tagalog
)
for p in "${PAGES[@]}"; do
  check "$p" 200 text/html
done

check /ads.txt 200 text/plain
check /robots.txt 200 text/plain
check /sitemap.xml 200 xml
check /site.webmanifest 200 manifest
check /favicon.ico 200
check /apple-touch-icon.png 200 image/png
check /this-page-does-not-exist 404 text/html
check /learn/not-a-language 404 text/html
check /llms.txt 200 text/plain
check /downloads/10-phrases-meeting-the-filipino-family.pdf 200 application/pdf
check /downloads/10-phrases-meeting-the-filipino-family-audio.zip 200 application/zip
# This repo does not generate an OG image. The live site 404s this path too.
check /opengraph-image 404

ads=$(curl -s "$BASE/ads.txt")
if [ "$ads" = "google.com, pub-6818717676578570, DIRECT, f08c47fec0942fa0" ] || [ "$ads" = $'google.com, pub-6818717676578570, DIRECT, f08c47fec0942fa0\n' ]; then
  echo "PASS /ads.txt body"
  pass=$((pass+1))
else
  echo "FAIL /ads.txt body"
  fail=$((fail+1))
fi

robots=$(curl -s "$BASE/robots.txt")
if [[ "$robots" == *"Sitemap: https://talkaph.com/sitemap.xml"* && "$robots" == *"Allow: /"* ]]; then
  echo "PASS /robots.txt sitemap"
  pass=$((pass+1))
else
  echo "FAIL /robots.txt sitemap"
  fail=$((fail+1))
fi

sitemap=$(curl -s "$BASE/sitemap.xml")
for loc in \
  "https://talkaph.com" \
  "https://talkaph.com/about" \
  "https://talkaph.com/blog" \
  "https://talkaph.com/blog/tagalog-phrases-for-tourists" \
  "https://talkaph.com/blog/tagalog-phrases-for-ofw-families" \
  "https://talkaph.com/blog/cebuano-phrases-for-cebu-trip" \
  "https://talkaph.com/blog/ilonggo-phrases-iloilo-bacolod" \
  "https://talkaph.com/blog/tagalog-christmas-phrases" \
  "https://talkaph.com/blog/tagalog-new-year-phrases" \
  "https://talkaph.com/contact" \
  "https://talkaph.com/free/meeting-the-filipino-family" \
  "https://talkaph.com/packs/meet-the-filipino-family" \
  "https://talkaph.com/contribute" \
  "https://talkaph.com/learn" \
  "https://talkaph.com/learn/cebuano" \
  "https://talkaph.com/learn/ilonggo" \
  "https://talkaph.com/learn/tagalog" \
  "https://talkaph.com/privacy"
do
  if [[ "$sitemap" == *"<loc>${loc}</loc>"* ]]; then
    echo "PASS sitemap $loc"
    pass=$((pass+1))
  else
    echo "FAIL sitemap missing $loc"
    fail=$((fail+1))
  fi
done
if printf '%s' "$sitemap" | grep -q '<loc>https://talkaph.com/record'; then
  echo "FAIL sitemap lists a /record URL"
  fail=$((fail+1))
else
  echo "PASS sitemap omits recording tools"
  pass=$((pass+1))
fi
if printf '%s' "$sitemap" | grep -q '<loc>[^<]*/</loc>'; then
  echo "FAIL sitemap has a trailing slash"
  fail=$((fail+1))
else
  echo "PASS sitemap has no trailing slashes"
  pass=$((pass+1))
fi

check_page_tags() { # path expected_canonical expect_noindex(0/1)
  local html canonical
  html=$(curl -s "$BASE$1")
  if [[ "$html" == *"G-MYMFYS2P5Z"* && "$html" == *"ca-pub-6818717676578570"* && "$html" == *"adsbygoogle.js"* ]]; then
    echo "PASS $1 analytics and adsense tags"
    pass=$((pass+1))
  else
    echo "FAIL $1 missing analytics or adsense tags"
    fail=$((fail+1))
  fi
  canonical=$(printf '%s' "$html" | grep -oE 'rel="canonical" href="[^"]+"' | head -1)
  if [ "$canonical" = "rel=\"canonical\" href=\"$2\"" ]; then
    echo "PASS $1 canonical $2"
    pass=$((pass+1))
  else
    echo "FAIL $1 canonical got: $canonical"
    fail=$((fail+1))
  fi
  if [ "$3" = "1" ]; then
    if [[ "$html" == *'content="noindex'* ]]; then
      echo "PASS $1 noindex"
      pass=$((pass+1))
    else
      echo "FAIL $1 expected noindex"
      fail=$((fail+1))
    fi
  fi
}

check_page_tags / "https://talkaph.com" 0
check_page_tags /about "https://talkaph.com/about" 0
check_page_tags /learn/tagalog "https://talkaph.com/learn/tagalog" 0
check_page_tags /blog "https://talkaph.com/blog" 0
check_page_tags /blog/tagalog-phrases-for-tourists "https://talkaph.com/blog/tagalog-phrases-for-tourists" 0
check_page_tags /blog/tagalog-phrases-for-ofw-families "https://talkaph.com/blog/tagalog-phrases-for-ofw-families" 0
check_page_tags /blog/cebuano-phrases-for-cebu-trip "https://talkaph.com/blog/cebuano-phrases-for-cebu-trip" 0
check_page_tags /blog/ilonggo-phrases-iloilo-bacolod "https://talkaph.com/blog/ilonggo-phrases-iloilo-bacolod" 0
check_page_tags /blog/tagalog-christmas-phrases "https://talkaph.com/blog/tagalog-christmas-phrases" 0
check_page_tags /blog/tagalog-new-year-phrases "https://talkaph.com/blog/tagalog-new-year-phrases" 0
check_page_tags /contact "https://talkaph.com/contact" 0
check_page_tags /about "https://talkaph.com/about" 0
check_page_tags /privacy "https://talkaph.com/privacy" 0
check_page_tags /free/meeting-the-filipino-family "https://talkaph.com/free/meeting-the-filipino-family" 0
check_page_tags /packs/meet-the-filipino-family "https://talkaph.com/packs/meet-the-filipino-family" 0
check_page_tags /contribute "https://talkaph.com/contribute" 0
check_page_tags /record "https://talkaph.com/record" 1

# Forms post to the Worker at /api/forms. The old Supabase host must be gone.
form_page() { # path needle
  local html
  html=$(curl -s "$BASE$1")
  if [[ "$html" == *'data-form-endpoint="/api/forms"'* && "$html" != *"supabase.co"* ]]; then
    echo "PASS $1 posts to /api/forms"
    pass=$((pass+1))
  else
    echo "FAIL $1 form endpoint"
    fail=$((fail+1))
  fi
  if [[ "$html" == *"href=\"/contact\""* && "$html" == *"href=\"/privacy\""* && "$html" == *"href=\"/about\""* && "$html" == *"href=\"/blog\""* ]]; then
    echo "PASS $1 footer links"
    pass=$((pass+1))
  else
    echo "FAIL $1 footer links"
    fail=$((fail+1))
  fi
}
form_page /contribute
form_page /contact
form_page /packs/meet-the-filipino-family

SAMPLER_HREF="https://talkaphshop.gumroad.com/l/10-phrases-filipino-family"
PACK1_HREF="https://talkaphshop.gumroad.com/l/meet-the-filipino-family"
pack=$(curl -s "$BASE/packs/meet-the-filipino-family")
if [[ "$pack" == *"Get Pack 1"* && "$pack" == *"href=\"$PACK1_HREF\""* && "$pack" == *"Get updates on new packs"* && "$pack" == *'data-form-endpoint="/api/forms"'* && "$pack" != *"coming soon"* && "$pack" != *"not up yet"* && "$pack" != *"Join the waitlist"* && "$pack" == *"$SAMPLER_HREF"* && "$pack" == *"US\$14.99"* && "$pack" == *"84 clips"* && "$pack" == *"54 phrases"* && "$pack" == *"27 Tagalog"* && "$pack" == *"32 Cebuano"* && "$pack" == *"25 Ilonggo"* && "$pack" != *"55 phrases"* && "$pack" != *"85 clips"* && "$pack" != *"26 Ilonggo"* && "$pack" == *"Halong kamo"* && "$pack" == *"Oo / Huo"* && "$pack" != *"new_il_custom_halong_ka.mp3"* ]]; then
  echo "PASS pack page links Get Pack 1 to Gumroad"
  pass=$((pass+1))
else
  echo "FAIL pack page CTA"
  fail=$((fail+1))
fi
sampler=$(curl -s "$BASE/free/meeting-the-filipino-family")
if [[ "$sampler" == *"Get it free on Gumroad"* && "$sampler" == *"href=\"$SAMPLER_HREF\""* && "$sampler" != *"data-form-endpoint"* && "$sampler" == *"Hindi po"* && "$sampler" == *"Gutom na ako"* && "$sampler" == *"Oo / Huo"* && "$sampler" == *"Halong kamo"* && "$sampler" == *"37 clips"* && "$sampler" != *"Mano po"* && "$sampler" != *"Masarap po ito"* && "$sampler" != *"DRAFT"* && "$sampler" != *"new_il_custom_halong_ka.mp3"* && "$sampler" == *"href=\"/contact\""* ]]; then
  echo "PASS sampler button links to Gumroad"
  pass=$((pass+1))
else
  echo "FAIL sampler page"
  fail=$((fail+1))
fi

about=$(curl -s "$BASE/about")
if [[ "$about" == *"New Zealand"* && "$about" == *"hello@talkaph.com"* && "$about" == *"ElevenLabs"* && "$about" != *"voice actor"* ]]; then
  echo "PASS /about explains who and how audio works"
  pass=$((pass+1))
else
  echo "FAIL /about copy"
  fail=$((fail+1))
fi
privacy=$(curl -s "$BASE/privacy")
if [[ "$privacy" == *"AdSense"* && "$privacy" == *"Klook"* && "$privacy" == *"GetYourGuide"* && "$privacy" == *"Booking.com"* && "$privacy" == *"waitlist"* ]]; then
  echo "PASS /privacy covers ads, affiliates, and the waitlist"
  pass=$((pass+1))
else
  echo "FAIL /privacy copy"
  fail=$((fail+1))
fi

for guide in /blog/tagalog-christmas-phrases /blog/tagalog-new-year-phrases; do
  html=$(curl -s "$BASE$guide")
  if [[ "$html" == *"FAQPage"* && "$html" == *"/learn/tagalog"* ]]; then
    echo "PASS $guide FAQPage and Tagalog link"
    pass=$((pass+1))
  else
    echo "FAIL $guide FAQ or learn link"
    fail=$((fail+1))
  fi
done

llms=$(curl -s "$BASE/llms.txt")
if [[ "$llms" == *"https://talkaph.com/learn/tagalog"* && "$llms" == *"tagalog-christmas-phrases"* && "$llms" == *"meet-the-filipino-family"* ]]; then
  echo "PASS /llms.txt"
  pass=$((pass+1))
else
  echo "FAIL /llms.txt"
  fail=$((fail+1))
fi

key=""
for f in "$ROOT"/public/*.txt; do
  [ -f "$f" ] || continue
  base=$(basename "$f" .txt)
  body=$(tr -d '\r\n' < "$f")
  if [ "$base" = "$body" ] && [[ "$base" =~ ^[A-Za-z0-9-]{8,128}$ ]]; then
    key=$base
  fi
done
if [ -n "$key" ]; then
  got=$(curl -s "$BASE/$key.txt" | tr -d '\r\n')
  if [ "$got" = "$key" ]; then
    echo "PASS /$key.txt IndexNow key"
    pass=$((pass+1))
  else
    echo "FAIL IndexNow key file"
    fail=$((fail+1))
  fi
else
  echo "FAIL no IndexNow key in public/"
  fail=$((fail+1))
fi

# Trailing-slash redirects must stay 308 and keep the query string.
check_redir() { # path expected_code expected_location_suffix
  local headers code loc
  headers=$(curl -s -D - -o /dev/null "$BASE$1")
  code=$(printf '%s' "$headers" | tr -d '\r' | awk 'BEGIN{c=""} /^HTTP/{c=$2} END{print c}')
  loc=$(printf '%s' "$headers" | tr -d '\r' | awk 'BEGIN{IGNORECASE=1} tolower($1)=="location:" { sub(/^[^:]+:[ \t]*/,""); print; exit }')
  if [ "$code" = "$2" ] && [[ "$loc" == *"$3" ]]; then
    echo "PASS $1 -> $code $loc"
    pass=$((pass+1))
  else
    echo "FAIL $1 -> $code $loc (wanted $2 *$3)"
    fail=$((fail+1))
  fi
}
check_redir /about/ 308 /about
check_redir "/about/?x=1" 308 "/about?x=1"
check_redir /learn/tagalog/ 308 /learn/tagalog
check_redir "/blog/tagalog-phrases-for-tourists/?q=1" 308 "/blog/tagalog-phrases-for-tourists?q=1"
check_redir /blog/tagalog-phrases-for-ofw-families/ 308 /blog/tagalog-phrases-for-ofw-families
check_redir "/blog/cebuano-phrases-for-cebu-trip/?q=1" 308 "/blog/cebuano-phrases-for-cebu-trip?q=1"
check_redir /blog/ilonggo-phrases-iloilo-bacolod/ 308 /blog/ilonggo-phrases-iloilo-bacolod
check_redir "/blog/tagalog-christmas-phrases/?q=1" 308 "/blog/tagalog-christmas-phrases?q=1"
check_redir /blog/tagalog-new-year-phrases/ 308 /blog/tagalog-new-year-phrases
check_redir /contact/ 308 /contact
check_redir "/packs/meet-the-filipino-family/?q=1" 308 "/packs/meet-the-filipino-family?q=1"
check_redir /free/meeting-the-filipino-family/ 308 /free/meeting-the-filipino-family
check_redir /record-cebuano/ 308 /record-cebuano

# Cache headers from public/_headers.
check /fix_079_maayong_aga_sa_inyo.mp3 200 audio/mpeg
# The Ilonggo learn page is a client component, so the filename lives in its script.
clip_name="fix_079_maayong_aga_sa_inyo.mp3"
clip_ok=0
ilo=$(curl -s "$BASE/learn/ilonggo")
if [[ "$ilo" == *"$clip_name"* ]]; then
  clip_ok=1
else
  while IFS= read -r src; do
    case "$src" in
      /*)
        js=$(curl -s "$BASE$src")
        if [[ "$js" == *"$clip_name"* ]]; then
          clip_ok=1
          break
        fi
        ;;
    esac
  done < <(printf '%s' "$ilo" | grep -oE 'src="[^"]+\.js"' | sed -E 's/^src="//; s/"$//')
fi
pack_audio=$(curl -s "$BASE/packs/meet-the-filipino-family")
if [ "$clip_ok" = "1" ] && [[ "$pack_audio" == *"$clip_name"* ]]; then
  echo "PASS Maayong aga sa inyo uses the confirmed clip name"
  pass=$((pass+1))
else
  echo "FAIL Maayong aga sa inyo clip name"
  fail=$((fail+1))
fi

check_header /tl_001_kamusta_ka.mp3 Cache-Control "max-age=604800"
check_header /tl_001_kamusta_ka.mp3 Content-Type "audio/mpeg"
check_header /ads.txt X-Content-Type-Options "nosniff"

# Every mp3 in public/, when the script is run from a checkout that has them.
if [ -d "$ROOT/public" ]; then
  mp3_fail=0
  mp3_n=0
  while IFS= read -r file; do
    name=$(basename "$file")
    mp3_n=$((mp3_n+1))
    res=$(curl -s -o /dev/null -w "%{http_code} %{content_type}" "$BASE/$name")
    code=${res%% *}
    ctype=${res#* }
    if [ "$code" != "200" ] || [[ "$ctype" != *"audio/mpeg"* ]]; then
      echo "FAIL /$name -> $code $ctype"
      mp3_fail=$((mp3_fail+1))
      fail=$((fail+1))
    else
      pass=$((pass+1))
    fi
  done < <(find "$ROOT/public" -name '*.mp3' | sort)
  if [ "$mp3_fail" = "0" ]; then
    echo "PASS $mp3_n mp3 files -> 200 audio/mpeg"
  else
    echo "FAIL $mp3_fail of $mp3_n mp3 files"
  fi
fi

# Client navigations request <path>.txt (static export flight data).
check /about.txt 200 text/plain
check /learn.txt 200 text/plain
check /learn/tagalog.txt 200 text/plain
check /blog.txt 200 text/plain
check /blog/tagalog-phrases-for-tourists.txt 200 text/plain
check /blog/tagalog-phrases-for-ofw-families.txt 200 text/plain
check /blog/cebuano-phrases-for-cebu-trip.txt 200 text/plain
check /blog/ilonggo-phrases-iloilo-bacolod.txt 200 text/plain
check /blog/tagalog-christmas-phrases.txt 200 text/plain
check /blog/tagalog-new-year-phrases.txt 200 text/plain
check /contact.txt 200 text/plain
check /packs/meet-the-filipino-family.txt 200 text/plain
check /free/meeting-the-filipino-family.txt 200 text/plain
check /contribute.txt 200 text/plain
check /index.txt 200 text/plain
check /__next._head.txt 200 text/plain
check /learn/tagalog/__next._full.txt 200 text/plain

# Workers html_handling redirects extension URLs. Vercel returns 404 for these.
# INFO only, so this script still passes against today's Vercel site.
html_redir=$(curl -s -D - -o /dev/null "$BASE/about.html" | tr -d '\r' | awk 'BEGIN{c=""} /^HTTP/{c=$2} tolower($1)=="location:"{loc=$2} END{print c, loc}')
echo "INFO /about.html -> ${html_redir:-no redirect} (Cloudflare static assets: 307 /about; Vercel today: 404)"
index_redir=$(curl -s -D - -o /dev/null "$BASE/index.html" | tr -d '\r' | awk 'BEGIN{c=""} /^HTTP/{c=$2} tolower($1)=="location:"{loc=$2} END{print c, loc}')
echo "INFO /index.html -> ${index_redir:-no redirect} (Cloudflare static assets: 307 /; Vercel today: 404)"

# Practice app: noindex PWA for Tagalog, Cebuano, and Ilonggo.
check /app 200 text/html
check /manifest.webmanifest 200 manifest
check /app/manifest.webmanifest 200 manifest
check /sw.js 200 javascript
check /android-chrome-192x192.png 200 image/png
check /android-chrome-512x512.png 200 image/png
check /maskable-icon-192.png 200 image/png
check /maskable-icon-512.png 200 image/png

app_html=$(curl -s "$BASE/app")
for bit in \
  "/manifest.webmanifest" \
  "apple-mobile-web-app-capable" \
  "apple-mobile-web-app-status-bar-style" \
  "apple-touch-icon" \
  "theme-color" \
  "noindex" \
  "0.2.0-beta" \
  "Send feedback" \
  "hello@talkaph.com" \
  "Download Tagalog for offline" \
  "Phrasebook" \
  "Tagalog" \
  "Cebuano" \
  "Ilonggo"
do
  if [[ "$app_html" == *"$bit"* ]]; then
    echo "PASS /app contains $bit"
    pass=$((pass+1))
  else
    echo "FAIL /app missing $bit"
    fail=$((fail+1))
  fi
done

if printf '%s' "$sitemap" | grep -q '<loc>https://talkaph.com/app'; then
  echo "FAIL sitemap lists /app"
  fail=$((fail+1))
else
  echo "PASS sitemap omits /app"
  pass=$((pass+1))
fi

man=$(curl -s "$BASE/manifest.webmanifest")
appman=$(curl -s "$BASE/app/manifest.webmanifest")
if [ "$man" = "$appman" ]; then
  echo "PASS /manifest.webmanifest matches /app/manifest.webmanifest"
  pass=$((pass+1))
else
  echo "FAIL manifest copies differ"
  fail=$((fail+1))
fi
if printf '%s' "$man" | node -e '
  let raw = "";
  process.stdin.on("data", (chunk) => { raw += chunk; });
  process.stdin.on("end", () => {
    const manifest = JSON.parse(raw);
    const icons = manifest.icons || [];
    const ok = manifest.name === "talkaPH"
      && manifest.short_name === "talkaPH"
      && manifest.scope === "/app"
      && manifest.start_url === "/app"
      && manifest.display === "standalone"
      && icons.some((icon) => String(icon.sizes || "").includes("192") && String(icon.src || "").includes("android-chrome-192x192.png") && String(icon.purpose || "any").includes("any"))
      && icons.some((icon) => String(icon.sizes || "").includes("512") && String(icon.src || "").includes("android-chrome-512x512.png"))
      && icons.some((icon) => String(icon.purpose || "").includes("maskable") && String(icon.sizes || "").includes("512"));
    process.exit(ok ? 0 : 1);
  });
'; then
  echo "PASS manifest scope, start_url, display, any and maskable icons"
  pass=$((pass+1))
else
  echo "FAIL manifest JSON"
  fail=$((fail+1))
fi

sw=$(curl -s "$BASE/sw.js")
if [[ "$sw" == *'addEventListener("fetch"'* && "$sw" == *"caches"* && "$sw" == *".mp3"* && "$sw" == *"talkaph-app-shell-v2"* && "$sw" == *"talkaph-audio-v2"* ]]; then
  echo "PASS /sw.js fetch handler caches audio with versioned caches"
  pass=$((pass+1))
else
  echo "FAIL /sw.js is missing the versioned offline fetch handler"
  fail=$((fail+1))
fi

check_redir /app/ 308 /app

# Hashed JS should be immutable. Discover one file from the homepage.
asset=$(curl -s "$BASE/" | grep -oE '/_next/static/[^"]+\.js' | head -1)
if [ -n "$asset" ]; then
  check "$asset" 200 javascript
  check_header "$asset" Cache-Control "immutable"
else
  echo "FAIL could not find a /_next/static script on /"
  fail=$((fail+1))
fi

if [[ "$BASE" == "https://talkaph.com" ]]; then
  w=$(curl -s -o /dev/null -D - "https://www.talkaph.com/learn?x=1" | tr -d '\r')
  echo "INFO www -> $(printf '%s' "$w" | awk 'BEGIN{c=""} /^HTTP/{c=$2} tolower($1)=="location:"{loc=$2} END{print c, loc}')"
  echo "INFO served by: $(curl -sI "$BASE/" | grep -iE '^(server|cf-ray|x-vercel-id):' | tr -d '\r' | tr '\n' ' ')"
fi

# Travel-guide trip cards: local photos, credits, and sponsored Klook buttons.
check_guide_card() { # path button-text in-text-link
  local html
  html=$(curl -s "$BASE$1")
  if [[ "$html" == *"$2"* && "$html" == *">$3</a>"* && "$html" == *'rel="sponsored nofollow noopener"'* && "$html" == *'aid=125678'* && "$html" == *'loading="lazy"'* && "$html" == *'Plan your trip'* && "$html" == *'Wikimedia Commons'* && "$html" == *'alt="'* ]]; then
    echo "PASS $1 trip card and in-text link"
    pass=$((pass+1))
  else
    echo "FAIL $1 trip card or in-text link"
    fail=$((fail+1))
  fi
}
check_guide_card /blog/tagalog-phrases-for-tourists "See things to do in Manila on Klook" "things to do in Manila"
check_guide_card /blog/cebuano-phrases-for-cebu-trip "See things to do in Cebu on Klook" "things to do in Cebu"
check_guide_card /blog/cebuano-phrases-for-cebu-trip "See things to do in Bohol on Klook" "things to do in Bohol"
check_guide_card /blog/ilonggo-phrases-iloilo-bacolod "See things to do in Iloilo on Klook" "things to do in Iloilo"
check_guide_card /blog/ilonggo-phrases-iloilo-bacolod "See things to do in Bacolod on Klook" "things to do in Bacolod"
for img in manila-fort-santiago cebu-kawasan-falls bohol-chocolate-hills bohol-philippine-tarsier iloilo-miagao-church bacolod-the-ruins; do
  meta=$(curl -s -o /dev/null -w '%{http_code} %{size_download}' "$BASE/images/guides/${img}.webp")
  code=${meta%% *}
  bytes=${meta##* }
  if [ "$code" = "200" ] && [ "$bytes" -gt 0 ] && [ "$bytes" -lt 200000 ]; then
    echo "PASS /images/guides/${img}.webp $bytes bytes"
    pass=$((pass+1))
  else
    echo "FAIL /images/guides/${img}.webp $meta"
    fail=$((fail+1))
  fi
done

echo "----"
echo "$pass passed, $fail failed"
exit $([ "$fail" -eq 0 ] && echo 0 || echo 1)
