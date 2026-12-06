# Heaven's Data

## Goal

A free, keyless educational API, like the Rick and Morty API, set in a world inspired by Preacher.
Its distinguishing feature is the soul generator: a stream of synthetic records with statuses and
locations, used to learn paging, filtering, bulk loading, rate limits and funnels.

## Principles (agreed with the owner)

- No key, no accounts, no user data collected. Cookies are postponed on purpose.
- Nothing is stored: souls are generated on the fly on every request.
- Catalog in the Rick and Morty API style (`info` + `results`, filters, comma-separated ids), no episodes.
  It is an API inspired by the series, not a description of it.
- Brand Heaven's Data and the current page design stay.
- One repository, one Vercel project: static pages in the root, functions in `api/`, shared code in `api/_lib/`.
  GCP is gone and is not used again.
- Open questions go to `todo.md` for agreement instead of being decided silently.

## Confident MVP means

- The live domain serves a stable API, every endpoint checked.
- Docs with examples let a newcomer make a first request in a minute.
- The batch limit really holds.
- No broken links or template leftovers on the pages.
- Nothing left in GCP.

## Decisions

- Canonical host: `heavensdata.com`.
- Social link: the project's own Instagram `instagram.com/heavens.data`, not a personal account.
- Batch limit: 10 per hour per IP, enforced by a Vercel Firewall rule; the in-memory limiter in `api/_lib/limiter.js` is only a best-effort backup.
- `/api/souls` and `/api/souls/batch` stay two separate endpoints: `/souls` is a short unlimited list (up to 20)
  for a first look, `/souls/batch` is 100 souls per call under the limit, for bulk loading.
- `seed` makes souls reproducible; with a seed, `/api/souls/batch` also takes `page`.

Remaining steps and open questions are in `todo.md`. The API reference for users is `about.html`; keep it in sync with `api/`.
