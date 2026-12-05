const crypto = require('crypto');
const { locations } = require('./data');
const { MAX_SEED_PAGE } = require('./config');

// Where a soul can be, how likely, and which statuses fit there.
const PLACES = [
  { name: 'Registration Gate', weight: 20, statuses: ['registered', 'in_transit'] },
  { name: 'Pray Fields', weight: 25, statuses: ['wandering', 'praying'] },
  { name: 'Magic Forest', weight: 15, statuses: ['wandering', 'resting'] },
  { name: 'Dormitory', weight: 25, statuses: ['resting'] },
  { name: 'Observational Cloud', weight: 5, statuses: ['watching'] },
  { name: 'All Saints Church', weight: 5, statuses: ['praying'] },
  { name: 'Hell', weight: 5, statuses: ['lost'] },
].map((p) => ({ ...p, location: locations.find((l) => l.name === p.name) }));

const STATUSES = [...new Set(PLACES.flatMap((p) => p.statuses))];

const FIRST = ['Abel', 'Agnes', 'Amos', 'Beatrice', 'Cain', 'Clara', 'Dolores', 'Eli', 'Esther', 'Felix', 'Gideon', 'Hazel', 'Ida', 'Jonah', 'Lena', 'Mabel', 'Noah', 'Opal', 'Rufus', 'Silas', 'Tessa', 'Uriah', 'Vera', 'Walt', 'Zelda'];
const LAST = ['Ashby', 'Barlow', 'Caldwell', 'Dunmore', 'Everett', 'Fairchild', 'Granger', 'Holloway', 'Ingram', 'Jessup', 'Kendrick', 'Lockwood', 'Mercer', 'Nolan', 'Oakley', 'Pruitt', 'Quimby', 'Rhodes', 'Sutton', 'Tolliver', 'Underhill', 'Voss', 'Whitlock', 'Yates'];

// A source of integers in [0, n). Random by default; seeded when a seed is given,
// so the same seed (and page) always yields the same souls.
const randomRng = { int: (n) => crypto.randomInt(n) };

function seededRng(seed, page) {
  // mulberry32, seeded from a hash of "seed:page".
  let a = crypto.createHash('sha256').update(`${seed}:${page}`).digest().readUInt32LE(0);
  const next = () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return { int: (n) => Math.floor(next() * n) };
}

const pick = (rng, arr) => arr[rng.int(arr.length)];

function soulId(rng) {
  let id = '';
  for (let i = 0; i < 6; i++) id += rng.int(256).toString(16).padStart(2, '0');
  return id;
}

function pickPlace(rng, places) {
  const total = places.reduce((sum, p) => sum + p.weight, 0);
  let r = rng.int(total);
  for (const p of places) {
    if (r < p.weight) return p;
    r -= p.weight;
  }
  return places[places.length - 1];
}

// filters: { location: <location id>, status: <status> } - both optional.
// options: { seed, page } - optional; with a seed the output is reproducible.
// Returns null when the filters match no place at all.
function generateSouls(count, filters = {}, { seed, page = 1 } = {}) {
  const rng = seed === undefined ? randomRng : seededRng(seed, page);
  let places = PLACES;
  if (filters.location) places = places.filter((p) => String(p.location.id) === String(filters.location));
  if (filters.status) places = places.filter((p) => p.statuses.includes(filters.status));
  if (places.length === 0) return null;

  const souls = [];
  for (let i = 0; i < count; i++) {
    const place = pickPlace(rng, places);
    const statuses = filters.status ? [filters.status] : place.statuses;
    souls.push({
      id: soulId(rng),
      name: `${pick(rng, FIRST)} ${pick(rng, LAST)}`,
      status: pick(rng, statuses),
      location: { id: place.location.id, name: place.location.name },
    });
  }
  return souls;
}

const SEED_PATTERN = /^[A-Za-z0-9_-]{1,64}$/;

// Validates the query shared by /souls and /souls/batch.
// Returns { error } or { filters, seed, page }. `page` is accepted only when allowPage is set,
// and only together with a seed: without one, souls are random and pages would mean nothing.
function parseSoulsQuery(query, { allowPage = false } = {}) {
  const { status, location, seed } = query;
  if (status !== undefined && !STATUSES.includes(status)) {
    return { error: `status must be one of: ${STATUSES.join(', ')}` };
  }
  if (location !== undefined && !locations.some((l) => String(l.id) === location)) {
    return { error: 'location must be a location id from /api/locations' };
  }
  if (seed !== undefined && !SEED_PATTERN.test(seed)) {
    return { error: 'seed must be 1 to 64 characters: letters, digits, "-" or "_"' };
  }
  let page = 1;
  if (query.page !== undefined) {
    if (!allowPage) return { error: 'page is not supported here; use /api/souls/batch?seed=...&page=...' };
    if (seed === undefined) return { error: 'page needs a seed: random souls have no pages' };
    page = Number(query.page);
    if (!Number.isInteger(page) || page < 1 || page > MAX_SEED_PAGE) {
      return { error: `page must be an integer from 1 to ${MAX_SEED_PAGE}` };
    }
  }
  return { filters: { status, location }, seed, page };
}

module.exports = { generateSouls, parseSoulsQuery, STATUSES };
