-- Private merchandising notes, never public product claims or checkout settings.
-- An explicit merchant review record cannot change product stock, status or price.
CREATE TABLE gift_merchandising_reviews (
  product_id uuid PRIMARY KEY REFERENCES products(id) ON DELETE RESTRICT,
  revision integer NOT NULL DEFAULT 1 CHECK (revision BETWEEN 1 AND 1000000000),
  stage text NOT NULL DEFAULT 'planning' CHECK (
    stage IN ('planning','supplier_review','costing','signoff_pending')
  ),
  packaging_plan jsonb NOT NULL DEFAULT '{"en":"","ar":""}'::jsonb CHECK (
    jsonb_typeof(packaging_plan)='object' AND packaging_plan ? 'en'
    AND packaging_plan ? 'ar'
  ),
  owner_notes jsonb NOT NULL DEFAULT '{"en":"","ar":""}'::jsonb CHECK (
    jsonb_typeof(owner_notes)='object' AND owner_notes ? 'en'
    AND owner_notes ? 'ar'
  ),
  component_cost_minor bigint CHECK (
    component_cost_minor IS NULL OR component_cost_minor BETWEEN 0 AND 100000000
  ),
  packaging_cost_minor bigint CHECK (
    packaging_cost_minor IS NULL OR packaging_cost_minor BETWEEN 0 AND 100000000
  ),
  labor_cost_minor bigint CHECK (
    labor_cost_minor IS NULL OR labor_cost_minor BETWEEN 0 AND 100000000
  ),
  proposed_price_minor bigint CHECK (
    proposed_price_minor IS NULL OR proposed_price_minor BETWEEN 1 AND 100000000
  ),
  lead_time_days smallint CHECK (
    lead_time_days IS NULL OR lead_time_days BETWEEN 0 AND 120
  ),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (
    stage <> 'signoff_pending' OR
    (component_cost_minor IS NOT NULL AND packaging_cost_minor IS NOT NULL
      AND labor_cost_minor IS NOT NULL AND proposed_price_minor IS NOT NULL
      AND lead_time_days IS NOT NULL
      AND length(trim(packaging_plan->>'en')) > 0
      AND length(trim(packaging_plan->>'ar')) > 0)
  )
);
COMMENT ON TABLE gift_merchandising_reviews IS
  'Private owner planning only. Never changes real product prices, inventory, checkout, or indexing.';
