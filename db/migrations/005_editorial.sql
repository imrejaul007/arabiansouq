CREATE TABLE IF NOT EXISTS editorial_entries (
  slug text PRIMARY KEY CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  kind text NOT NULL CHECK (kind IN ('guide','landing')),
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published')),
  document jsonb NOT NULL CHECK (jsonb_typeof(document)='object'),
  published_at timestamptz,
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (status <> 'published' OR published_at IS NOT NULL)
);
CREATE INDEX IF NOT EXISTS editorial_publication ON editorial_entries(kind,status,published_at DESC);
CREATE UNIQUE INDEX IF NOT EXISTS editorial_landing_path ON editorial_entries((document->>'path')) WHERE kind='landing';
CREATE TABLE IF NOT EXISTS editorial_revisions (
  id uuid PRIMARY KEY,
  entry_slug text NOT NULL REFERENCES editorial_entries(slug),
  status text NOT NULL CHECK (status IN ('draft','published')),
  document jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS editorial_revision_history ON editorial_revisions(entry_slug,created_at DESC);
