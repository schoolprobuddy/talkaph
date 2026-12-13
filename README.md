# talkaPH

Free Tagalog, Cebuano, and Ilonggo phrases with audio. The live site is a Cloudflare Workers static-asset deploy. This branch adds the www redirect and the form API in a Worker script.

## Preview locally

```bash
npm ci
npm test
npm run check:export
npm run build
npx wrangler dev --port 8787
```

Open http://127.0.0.1:8787. `wrangler dev` is a local preview. Do not run `npm run deploy` until the D1 database id below is a real one and the owner has reviewed the draft pull request.

`bash scripts/smoke-test.sh http://127.0.0.1:8787` checks the built site, including redirects from `public/_redirects`.

## Forms and D1

`/contribute`, `/contact`, the pack waitlist, and the free-sampler email form all `POST` JSON to `/api/forms`. The Worker (`worker/index.mjs`) checks a honeypot field (`hp_field`), validates the body, rate-limits by a hash of the IP and by email, and writes a row to D1 binding `TALKAPH_DB`.

The binding in `wrangler.jsonc` is a placeholder:

```jsonc
"d1_databases": [
  {
    "binding": "TALKAPH_DB",
    "database_name": "talkaph-forms",
    "database_id": "00000000-0000-0000-0000-000000000000"
  }
]
```

Before the first deploy of this Worker:

```bash
npx wrangler d1 create talkaph-forms
```

Paste the printed `database_id` over the zeros in `wrangler.jsonc`, then:

```bash
npx wrangler d1 execute talkaph-forms --remote --file=schema/forms.sql
```

Until that binding exists, `POST /api/forms` returns 503 and the pages show the error. The Worker also runs `CREATE TABLE IF NOT EXISTS`, so a local `wrangler dev` creates the table in the local D1 state on the first submission.

`run_worker_first` is true so `www.talkaph.com` can 301 to `https://talkaph.com` (path and query kept) before static assets are served. That counts every request as a Worker invocation. The free plan includes 100,000 requests a day.

## Gumroad

`PACK1_GUMROAD_URL` is `https://talkaphshop.gumroad.com/l/meet-the-filipino-family`. The pack page button reads **Get Pack 1** and shows US$14.99. Until the end of 20 Dec 2026 New Zealand time the page also shows `Use code WAITLIST for US$3 off until 20 Dec.` The email form stays as **Get updates on new packs** and still posts `kind: "waitlist"` to `/api/forms`. `SAMPLER_GUMROAD_URL` is the free pay-what-you-want sampler on `talkaphshop.gumroad.com`. The sampler page does not use the on-site email form.

## IndexNow

The key file is `public/<key>.txt` at the site root. Do not ping IndexNow until this branch is deployed and that file is live at `https://talkaph.com/<key>.txt`.

```bash
npm run indexnow                 # prints the URL list, sends nothing
npm run indexnow -- --submit     # checks the live key file, then POST https://api.indexnow.org/indexnow
```

## llms.txt

`https://talkaph.com/llms.txt` describes the languages, guides, and the two family downloads.
