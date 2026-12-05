const { handle, pageUrl } = require('../_lib/http');
const { generateSouls, parseSoulsQuery } = require('../_lib/souls');
const { consume } = require('../_lib/limiter');
const { BATCH_SIZE, MAX_SEED_PAGE } = require('../_lib/config');

module.exports = handle((req, res) => {
  const parsed = parseSoulsQuery(req.query, { allowPage: true });
  if (parsed.error) return res.status(400).json({ error: parsed.error });

  // Check the filters first so a bad request does not burn a batch.
  const { seed, page } = parsed;
  const results = generateSouls(BATCH_SIZE, parsed.filters, { seed, page });
  if (!results) return res.status(404).json({ error: 'There is nothing here' });

  // Best effort per function instance. The real limit is a Vercel Firewall rule (see CLAUDE.md).
  const quota = consume(req);
  res.setHeader('X-RateLimit-Limit', String(quota.limit));
  res.setHeader('X-RateLimit-Remaining', String(quota.remaining));
  res.setHeader('X-RateLimit-Reset', String(quota.resetSeconds));
  if (!quota.allowed) {
    res.setHeader('Retry-After', String(quota.resetSeconds));
    return res.status(429).json({ error: 'Batch limit reached, try again later', retry_after_seconds: quota.resetSeconds });
  }

  const info = { count: results.length };
  if (seed !== undefined) {
    const path = '/api/souls/batch';
    Object.assign(info, {
      seed,
      page,
      next: page < MAX_SEED_PAGE ? pageUrl(req, path, req.query, page + 1) : null,
      prev: page > 1 ? pageUrl(req, path, req.query, page - 1) : null,
    });
  }
  return res.status(200).json({ info, results });
});
