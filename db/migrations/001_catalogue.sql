-- Native Arabian SouQ catalogue. Monetary values are integer AED fils.
CREATE TABLE brands (
  id text PRIMARY KEY CHECK (id ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name jsonb NOT NULL CHECK (jsonb_typeof(name) = 'object' AND name ? 'en' AND name ? 'ar'),
  tagline jsonb NOT NULL DEFAULT '{"en":"","ar":""}',
  description jsonb NOT NULL DEFAULT '{"en":"","ar":""}',
  image text NOT NULL DEFAULT '/images/architecture.webp',
  wordmark text NOT NULL,
  active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name jsonb NOT NULL CHECK (jsonb_typeof(name) = 'object' AND name ? 'en' AND name ? 'ar'),
  description jsonb NOT NULL DEFAULT '{"en":"","ar":""}',
  story jsonb NOT NULL DEFAULT '{"en":"","ar":""}',
  brand_id text NOT NULL REFERENCES brands(id) ON DELETE RESTRICT,
  category text NOT NULL CHECK (category IN ('fragrance','oud','fashion','jewellery','gifts')),
  status text NOT NULL DEFAULT 'DRAFT' CHECK (status IN ('DRAFT','ACTIVE','ARCHIVED')),
  image text NOT NULL DEFAULT '/images/architecture.webp',
  gallery jsonb NOT NULL DEFAULT '[]' CHECK (jsonb_typeof(gallery) = 'array'),
  specs jsonb NOT NULL DEFAULT '[]' CHECK (jsonb_typeof(specs) = 'array'),
  notes jsonb NOT NULL DEFAULT '[]' CHECK (jsonb_typeof(notes) = 'array'),
  badge jsonb,
  featured boolean NOT NULL DEFAULT false,
  is_sample boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX products_public_category ON products(category, brand_id, id) WHERE status='ACTIVE' AND is_sample=false;
CREATE INDEX products_updated_at ON products(updated_at DESC);

CREATE TABLE variants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
  sku text NOT NULL UNIQUE CHECK (length(sku) BETWEEN 1 AND 100),
  label jsonb NOT NULL CHECK (jsonb_typeof(label) = 'object' AND label ? 'en' AND label ? 'ar'),
  price_minor bigint NOT NULL CHECK (price_minor >= 0 AND price_minor <= 100000000),
  stock_on_hand integer NOT NULL DEFAULT 0 CHECK (stock_on_hand >= 0),
  stock_reserved integer NOT NULL DEFAULT 0 CHECK (stock_reserved >= 0 AND stock_reserved <= stock_on_hand),
  active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX variants_product ON variants(product_id, id);

CREATE TABLE audit_log (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  actor text NOT NULL,
  action text NOT NULL,
  entity_type text NOT NULL,
  entity_id text NOT NULL,
  details jsonb NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX audit_log_recent ON audit_log(created_at DESC);
CREATE INDEX audit_log_entity ON audit_log(entity_type, entity_id, created_at DESC);

CREATE TABLE rate_limits (
  bucket text PRIMARY KEY,
  hits integer NOT NULL CHECK (hits > 0),
  expires_at timestamptz NOT NULL
);
CREATE INDEX rate_limits_expiry ON rate_limits(expires_at);
