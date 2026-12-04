// POST /api/dc — records one anonymous event from The Daily Case (public/daily-case-assets/app.js).
// Stores no IP address, user ID, or device identifier. Writes to the same D1 database as /api/e
// (binding DB), in its own table, which it creates on first use. See migrations/0002_dc_events.sql.
import { puzzleDay } from '../../lib/analytics-shared.js';

const EVENTS = new Set(['intro', 'start', 'finish', 'next', 'replay']);
const SETS = new Set(['a', 'b']);

const int = (v, max) => (Number.isFinite(v) ? Math.max(0, Math.min(max, Math.round(v))) : null);
const word = (v, max = 40) => (typeof v === 'string' && v ? v.toLowerCase().replace(/[^a-z0-9._-]/g, '').slice(0, max) || null : null);

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS dc_events (
     id INTEGER PRIMARY KEY, ts INTEGER NOT NULL, day TEXT NOT NULL, set_id TEXT NOT NULL, event TEXT NOT NULL,
     case_id TEXT, case_n INTEGER, best INTEGER, choice TEXT, clues INTEGER, decisive INTEGER, secs INTEGER,
     src TEXT, country TEXT)`,
  `CREATE INDEX IF NOT EXISTS dc_events_set_event ON dc_events (set_id, event, case_n)`,
];
let ready = null;
export function ensureTable(db) {
  ready ??= db.batch(SCHEMA.map((sql) => db.prepare(sql))).catch((err) => { ready = null; throw err; });
  return ready;
}

export async function onRequestPost({ request, env }) {
  if (!env.DB) return new Response(null, { status: 503 });
  let body;
  try {
    const text = await request.text();
    if (text.length > 1000) return new Response(null, { status: 413 });
    body = JSON.parse(text);
  } catch {
    return new Response(null, { status: 400 });
  }
  if (!body || !EVENTS.has(body.e) || !SETS.has(body.set)) return new Response(null, { status: 400 });

  const finish = body.e === 'finish';
  const flag = (v) => (v == null ? null : v ? 1 : 0);
  const now = new Date();
  await ensureTable(env.DB);
  await env.DB.prepare(
    `INSERT INTO dc_events (ts, day, set_id, event, case_id, case_n, best, choice, clues, decisive, secs, src, country)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  ).bind(
    Math.floor(now.getTime() / 1000),
    puzzleDay(now),
    body.set,
    body.e,
    word(body.c, 60),
    int(body.n, 100),
    finish ? flag(body.best) : null,
    finish ? word(body.choice, 40) : null,
    finish ? int(body.clues, 20) : null,
    finish ? flag(body.decisive) : null,
    finish ? int(body.secs, 86400) : null,
    body.e === 'intro' || body.e === 'start' ? word(body.src) : null,
    word(request.cf?.country, 2),
  ).run();

  return new Response(null, { status: 204 });
}

export function onRequest() {
  return new Response(null, { status: 405, headers: { allow: 'POST' } });
}
