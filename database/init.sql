CREATE TABLE IF NOT EXISTS todos (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  done BOOLEAN NOT NULL DEFAULT false
);
INSERT INTO todos (title, done) VALUES ('First task (from init.sql)', false)
ON CONFLICT DO NOTHING;