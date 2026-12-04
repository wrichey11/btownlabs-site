// GET /api/dc-stats?days=30 — The Daily Case pilot numbers, per case set. Shown at /daily-case-stats.
// Requires the STATS_KEY secret as a Bearer token (the same key as /api/stats).
import { addDays, json, puzzleDay } from '../../lib/analytics-shared.js';
import { ensureTable } from './dc.js';

export async function onRequestGet({ request, env }) {
  const key = env.STATS_KEY;
  if (!key || request.headers.get('authorization') !== `Bearer ${key}`) return json({ error: 'unauthorized' }, 401);
  if (!env.DB) return json({ error: 'The DB binding is missing.' }, 503);
  await ensureTable(env.DB);

  const days = Math.max(1, Math.min(365, Number(new URL(request.url).searchParams.get('days')) || 30));
  const from = addDays(puzzleDay(), -(days - 1));
  const q = (sql, ...args) => env.DB.prepare(sql).bind(...args).all().then((r) => r.results);

  const [cases, intros, choices, sources] = await Promise.all([
    q(`SELECT set_id, case_n, case_id,
         SUM(event = 'start') AS starts, SUM(event = 'finish') AS finishes, SUM(event = 'next') AS next_taps,
         SUM(event = 'replay') AS replays,
         SUM(CASE WHEN event = 'finish' THEN best END) AS best_first,
         SUM(CASE WHEN event = 'finish' THEN decisive END) AS saw_decisive,
         ROUND(AVG(CASE WHEN event = 'finish' THEN clues END), 1) AS avg_clues,
         ROUND(AVG(CASE WHEN event = 'finish' AND secs <= 1800 THEN secs END)) AS avg_secs
       FROM dc_events WHERE day >= ? AND case_n IS NOT NULL
       GROUP BY set_id, case_n, case_id ORDER BY set_id, case_n`, from),
    q(`SELECT set_id, COUNT(*) AS n FROM dc_events WHERE day >= ? AND event = 'intro' GROUP BY set_id`, from),
    q(`SELECT set_id, case_id, choice, COUNT(*) AS n FROM dc_events WHERE day >= ? AND event = 'finish'
       GROUP BY set_id, case_id, choice`, from),
    q(`SELECT set_id, src, COUNT(*) AS n FROM dc_events WHERE day >= ? AND event = 'start' AND case_n = 1 AND src IS NOT NULL
       GROUP BY set_id, src ORDER BY n DESC LIMIT 20`, from),
  ]);
  return json({ from, days, cases, intros, choices, sources });
}
