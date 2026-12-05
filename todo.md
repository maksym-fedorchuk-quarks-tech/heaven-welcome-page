# TODO and open questions

Items to agree on before or after merging. Add here instead of deciding silently.

## Before merging HD-1 (owner)

- [ ] **Check the Vercel preview.** It is behind Vercel login, so nothing has been opened yet. Check every endpoint,
      the `[id]` routes, `seed`/`page` on souls, `429` on the batch, and the three pages plus `404.html`.
- [ ] **Vercel Firewall rate-limit rule** for `/api/souls/batch`: 10 requests per hour per IP, answering `429`.
      The in-code limiter stays as a best-effort backup (it is per function instance).
- [ ] **Domain.** `heavensdata.com` is canonical; `www.heavensdata.com` redirects to it in Vercel domain settings.
- [ ] Merge `HD-1` into `main`.

## Cleanup outside this repository (owner)

- [ ] Delete the `GCP_KEY` secret in the GitHub repository settings (the GCS deploy workflow is removed).
- [ ] Decommission the GCS bucket `www.heavensdata.com`, the `token-generator` Cloud Function and the BigQuery token tables in project `publicdatasource`.
- [ ] Check that DNS for the domain points to Vercel only.
- [ ] Archive the `heaven-data-source` repository once nothing depends on it.

## Needs a decision (postponed, not blocking MVP)

- [ ] **Who is a "requester" for the batch limit?** The IP, as seen by the Vercel Firewall rule. The in-code backup keeps only a salted hash of it in memory.
- [ ] **`/souls` vs `/souls/batch`.** Keep both, or fold the short list into the batch endpoint?
- [ ] **Soul fields.** Now `id`, `name`, `status`, `location`. Anything else (dates, link to a character)?
- [ ] **Characters and souls.** Should some characters have a matching soul (`soul_id`)?
- [ ] **Page size.** Catalog pages hold 10 items (to show paging with 16 characters). Rick and Morty uses 20.
- [ ] **Catalog content.** Review the 16 characters, their statuses and species. Statuses are API fiction, not canon.
- [ ] **Fan-project wording.** Kept as is for MVP; review the "unofficial, not affiliated" disclaimer and the use of character names.
- [ ] **Instagram link.** Pages use `instagram.com/heavens.data`; the unmerged `november-dev` branch switched it to `instagram.com/data.preacher`. Which one?
- [ ] **Cookies.** Postponed on purpose. Nothing sets cookies now.

## Portal

- [ ] All Saints Church has no picture of its own and shows the site background (`images/bg.png`).
- [ ] Location texts (Registration Gate rewritten from a lorem ipsum placeholder) need the owner's review.
- [ ] Images are 1.7 to 3 MB PNGs; compress them for faster pages.

## Ideas for later

- [ ] OpenAPI spec and a "Try it" console on the docs page.
- [ ] Code samples (curl, Python, JS) next to each endpoint.
- [ ] CSV output (`format=csv`) for souls.
- [ ] Tutorials: funnels, filtering, bulk loading with the batch limit, reproducible datasets with `seed`.
