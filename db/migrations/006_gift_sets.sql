ALTER TABLE products ADD COLUMN gifting jsonb NOT NULL DEFAULT
  '{"occasions":[],"recipients":[],"sizeRequired":false,"giftPackagingIncluded":false}'::jsonb
  CHECK (jsonb_typeof(gifting)='object');

ALTER TABLE variants
  ADD COLUMN attributes jsonb NOT NULL DEFAULT '{}'::jsonb CHECK(jsonb_typeof(attributes)='object'),
  ADD COLUMN inventory_mode text NOT NULL DEFAULT 'standalone'
    CHECK(inventory_mode IN ('standalone','components')),
  ADD COLUMN sold_individually boolean NOT NULL DEFAULT true,
  ADD CONSTRAINT component_sets_have_no_independent_stock
    CHECK(inventory_mode='standalone' OR (stock_on_hand=0 AND stock_reserved=0));

CREATE TABLE variant_components (
  parent_variant_id uuid NOT NULL REFERENCES variants(id),
  component_variant_id uuid NOT NULL REFERENCES variants(id),
  quantity integer NOT NULL CHECK(quantity BETWEEN 1 AND 100),
  PRIMARY KEY(parent_variant_id,component_variant_id),
  CHECK(parent_variant_id<>component_variant_id)
);
CREATE INDEX variant_components_component_idx ON variant_components(component_variant_id);
CREATE INDEX products_gifting_idx ON products USING gin(gifting);

ALTER TABLE order_items
  ADD COLUMN variant_attributes jsonb NOT NULL DEFAULT '{}'::jsonb,
  ADD COLUMN inventory_mode text NOT NULL DEFAULT 'standalone'
    CHECK(inventory_mode IN ('standalone','components'));

CREATE TABLE order_item_components (
  order_item_id uuid NOT NULL REFERENCES order_items(id),
  variant_id uuid NOT NULL REFERENCES variants(id),
  product_id uuid NOT NULL REFERENCES products(id),
  sku text NOT NULL,
  product_name jsonb NOT NULL,
  variant_label jsonb NOT NULL,
  variant_attributes jsonb NOT NULL DEFAULT '{}'::jsonb,
  quantity_per_set integer NOT NULL CHECK(quantity_per_set BETWEEN 1 AND 100),
  PRIMARY KEY(order_item_id,variant_id)
);

-- This snapshot, rather than the current gift composition, settles held stock.
CREATE TABLE order_inventory (
  order_id uuid NOT NULL REFERENCES orders(id),
  variant_id uuid NOT NULL REFERENCES variants(id),
  quantity integer NOT NULL CHECK(quantity BETWEEN 1 AND 1000000),
  PRIMARY KEY(order_id,variant_id)
);
INSERT INTO order_inventory(order_id,variant_id,quantity)
  SELECT order_id,variant_id,sum(quantity)::integer FROM order_items GROUP BY order_id,variant_id;
