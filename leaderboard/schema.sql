CREATE TABLE IF NOT EXISTS highscores (
  player TEXT PRIMARY KEY,
  name TEXT NOT NULL CHECK(length(name) BETWEEN 1 AND 16),
  score INTEGER NOT NULL CHECK(score > 0),
  level INTEGER NOT NULL CHECK(level > 0),
  achieved INTEGER NOT NULL DEFAULT (unixepoch())
);
CREATE INDEX IF NOT EXISTS ranking ON highscores(score DESC, level DESC, achieved, player);
