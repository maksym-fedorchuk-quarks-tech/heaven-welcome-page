# TODO and open questions

Items to agree on before or after merging. Add here instead of deciding silently.

## Production (owner)

- [ ] **Domain.** `heavensdata.com` is canonical, but `www.heavensdata.com` serves the site with `200` instead of
      redirecting. Set the redirect in Vercel domain settings.
- [ ] **`X-RateLimit-*` headers.** They come from the in-code backup limiter, not from the Firewall rule, so they can
      disagree with the real limit. Remove them, or keep them undocumented as now?

## Cleanup outside this repository (owner)

- [ ] Delete the `GCP_KEY` secret in the GitHub repository settings (the GCS deploy workflow is removed). Still present.
- [ ] Check that DNS for the domain points to Vercel only.

GCP resources are removed and the old data-source repository is gone (owner, 2026-12-06).

## Needs a decision (postponed, not blocking MVP)

- [ ] **Soul fields.** Now `id`, `name`, `status`, `location`. Anything else (dates, link to a character)?
- [ ] **Characters and souls.** Should some characters have a matching soul (`soul_id`)?
- [ ] **Page size.** Catalog pages hold 10 items (to show paging with 16 characters). Rick and Morty uses 20.
- [ ] **Catalog content.** Review the 16 characters, their statuses and species. Statuses are API fiction, not canon.
- [ ] **Fan-project wording.** Kept as is for MVP; review the "unofficial, not affiliated" disclaimer and the use of character names.
- [ ] **Cookies.** Postponed on purpose. Nothing sets cookies now.

## Portal

- [ ] All Saints Church has no picture of its own and shows the site background (`images/bg.png`).
- [ ] Location texts (Registration Gate rewritten from a lorem ipsum placeholder) need the owner's review.
- [ ] Images are 1.7 to 3 MB PNGs; compress them for faster pages.
- [ ] **Google Fonts.** `assets/css/main.css` loads Merriweather and Source Sans Pro from `fonts.googleapis.com`, so every
      page view sends the visitor's IP to Google. Self-host the fonts to match "we collect nothing"?
- [ ] **Stale branches** `october_dev` and `november-dev` (unmerged, superseded by HD-1), `masively` and `token` (merged)
      still mention the old data-source repository and GCP. Delete them?

## Ideas for later

- [ ] OpenAPI spec and a "Try it" console on the docs page.
- [ ] Code samples (curl, Python, JS) next to each endpoint.
- [ ] CSV output (`format=csv`) for souls.
- [ ] Tutorials: funnels, filtering, bulk loading with the batch limit, reproducible datasets with `seed`.
