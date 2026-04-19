-- Run this in the Supabase SQL editor for your project

CREATE TABLE IF NOT EXISTS responses (
  id              BIGSERIAL PRIMARY KEY,
  session_id      TEXT,
  condition       SMALLINT NOT NULL,
  product_type    TEXT,
  position_chosen SMALLINT,
  item_id         SMALLINT,
  item_name       TEXT,
  time_ms         INTEGER,
  scroll_max_pct  SMALLINT,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Allow anonymous inserts and reads (fine for a class experiment)
ALTER TABLE responses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "allow anon insert" ON responses
  FOR INSERT TO anon WITH CHECK (true);

CREATE POLICY "allow anon select" ON responses
  FOR SELECT TO anon USING (true);
