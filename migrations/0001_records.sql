-- Each browser owns one record. last_start consumes even a slower valid run.
CREATE TABLE IF NOT EXISTS records (
  player TEXT PRIMARY KEY NOT NULL,
  callsign TEXT NOT NULL CHECK(length(callsign) BETWEEN 1 AND 12),
  best_ms INTEGER NOT NULL CHECK(best_ms BETWEEN 20000 AND 7200000),
  achieved_at INTEGER NOT NULL,
  last_start INTEGER NOT NULL
) STRICT, WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS fastest ON records(best_ms, achieved_at, player);
