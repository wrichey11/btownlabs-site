-- The Daily Case analytics: one row per event. No user IDs, no IP addresses, no device identifiers.
-- functions/api/dc.js also creates this table on first use, so running this by hand is optional.
CREATE TABLE IF NOT EXISTS dc_events (
  id       INTEGER PRIMARY KEY,
  ts       INTEGER NOT NULL,   -- server time, Unix seconds
  day      TEXT    NOT NULL,   -- YYYY-MM-DD, Eastern
  set_id   TEXT    NOT NULL,   -- a | b (which case set the link pointed to)
  event    TEXT    NOT NULL,   -- intro | start | finish | next | replay
  case_id  TEXT,               -- case slug
  case_n   INTEGER,            -- case position in its set (1 = first case)
  best     INTEGER,            -- finish: 1 = first call was the best call
  choice   TEXT,               -- finish: choice ID of the first call
  clues    INTEGER,            -- finish: evidence opened before deciding
  decisive INTEGER,            -- finish: 1 = opened all decisive evidence first
  secs     INTEGER,            -- finish: seconds from first seeing the case to locking in
  src      TEXT,               -- intro/start: ?src= or referrer host
  country  TEXT                -- two-letter country from Cloudflare, nothing finer
);
CREATE INDEX IF NOT EXISTS dc_events_set_event ON dc_events (set_id, event, case_n);
