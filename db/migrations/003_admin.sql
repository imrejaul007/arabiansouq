CREATE TABLE IF NOT EXISTS admin_credentials (
  singleton text PRIMARY KEY CHECK (singleton='owner'),
  password_hash text NOT NULL CHECK (password_hash ~ '^[a-f0-9]{32}:[a-f0-9]{128}$'),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS admin_sessions (
  token_hash text PRIMARY KEY CHECK (token_hash ~ '^[a-f0-9]{64}$'),
  auth_version text NOT NULL CHECK (auth_version ~ '^[a-f0-9]{64}$'),
  created_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL,
  CHECK (expires_at > created_at)
);
CREATE INDEX IF NOT EXISTS admin_sessions_expiry ON admin_sessions(expires_at);
