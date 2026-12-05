const { handle } = require('../_lib/http');
const { generateSouls, parseSoulsQuery } = require('../_lib/souls');
const { SOULS_LIST_DEFAULT, SOULS_LIST_MAX } = require('../_lib/config');

module.exports = handle((req, res) => {
  const count = req.query.count === undefined ? SOULS_LIST_DEFAULT : Number(req.query.count);
  if (!Number.isInteger(count) || count < 1 || count > SOULS_LIST_MAX) {
    return res.status(400).json({ error: `count must be an integer from 1 to ${SOULS_LIST_MAX}` });
  }
  const parsed = parseSoulsQuery(req.query);
  if (parsed.error) return res.status(400).json({ error: parsed.error });

  // With a seed, these are the first `count` souls of /souls/batch?seed=...&page=1.
  const results = generateSouls(count, parsed.filters, { seed: parsed.seed });
  if (!results) return res.status(404).json({ error: 'There is nothing here' });
  const info = { count: results.length };
  if (parsed.seed !== undefined) info.seed = parsed.seed;
  return res.status(200).json({ info, results });
});
