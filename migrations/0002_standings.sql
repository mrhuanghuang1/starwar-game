-- Additive migration. Never rename, rewrite or delete the v1 records.
CREATE TABLE IF NOT EXISTS standings (
  player TEXT PRIMARY KEY NOT NULL,
  callsign TEXT NOT NULL CHECK(length(callsign) BETWEEN 1 AND 12),
  best_ms INTEGER CHECK(best_ms BETWEEN 20000 AND 7200000),
  progress INTEGER NOT NULL DEFAULT 0 CHECK(progress BETWEEN 0 AND 139),
  achieved_at INTEGER NOT NULL,
  last_start INTEGER NOT NULL DEFAULT 0,
  imported_ms INTEGER,
  source TEXT NOT NULL CHECK (source IN ('run','import','progress','v1')),
  CHECK ((best_ms IS NOT NULL AND progress=0) OR (best_ms IS NULL AND progress>0))
) STRICT, WITHOUT ROWID;

CREATE INDEX IF NOT EXISTS top_runs ON standings(
  (best_ms IS NULL), best_ms, progress DESC, achieved_at, player
);

INSERT OR IGNORE INTO standings(player,callsign,best_ms,achieved_at,last_start,source)
SELECT player,callsign,best_ms,achieved_at,last_start,'v1' FROM records;
