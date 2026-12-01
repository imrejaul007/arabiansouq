CREATE TABLE IF NOT EXISTS commerce_settings (
 key text PRIMARY KEY, value jsonb NOT NULL, updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE SEQUENCE IF NOT EXISTS order_number_seq START 100001;
CREATE TABLE IF NOT EXISTS orders (
 id uuid PRIMARY KEY, order_number text NOT NULL UNIQUE DEFAULT ('ASQ-'||nextval('order_number_seq')),
 email text NOT NULL, customer_name text NOT NULL, phone text, locale text NOT NULL CHECK(locale IN ('ar','en')),
 currency text NOT NULL CHECK(currency='AED'), subtotal_minor bigint NOT NULL CHECK(subtotal_minor>=0),
 shipping_minor bigint NOT NULL CHECK(shipping_minor>=0), tax_minor bigint NOT NULL CHECK(tax_minor>=0),
 total_minor bigint NOT NULL CHECK(total_minor>0 AND total_minor=subtotal_minor+shipping_minor+tax_minor),
 refunded_minor bigint NOT NULL DEFAULT 0 CHECK(refunded_minor>=0 AND refunded_minor<=total_minor),
 refund_pending_minor bigint NOT NULL DEFAULT 0 CHECK(refund_pending_minor>=0 AND refund_pending_minor<=total_minor),
 refund_reconciled_at timestamptz,
 status text NOT NULL DEFAULT 'pending_payment' CHECK(status IN ('pending_payment','paid','cancelled','expired','refunded','payment_review')),
 reservation_status text NOT NULL DEFAULT 'held' CHECK(reservation_status IN ('held','consumed','released')),
 payment_review_reason text,
 fulfillment_status text NOT NULL DEFAULT 'unfulfilled' CHECK(fulfillment_status IN ('unfulfilled','processing','fulfilled','cancelled')),
 shipping_address jsonb NOT NULL, gift_note text, idempotency_key uuid NOT NULL UNIQUE, request_fingerprint text NOT NULL,
 access_token_hash text NOT NULL, payment_session_id text UNIQUE, payment_intent_id text, checkout_url text,
 payment_creation_attempts integer NOT NULL DEFAULT 0 CHECK(payment_creation_attempts>=0),
 reserved_until timestamptz NOT NULL, paid_at timestamptz, fulfilled_at timestamptz,
 created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS orders_recent ON orders(created_at DESC,id);
CREATE INDEX IF NOT EXISTS orders_pending ON orders(reserved_until) WHERE status='pending_payment';
CREATE TABLE IF NOT EXISTS order_items (
 id uuid PRIMARY KEY, order_id uuid NOT NULL REFERENCES orders(id), product_id uuid NOT NULL REFERENCES products(id),
 variant_id uuid NOT NULL REFERENCES variants(id), product_name jsonb NOT NULL, variant_label jsonb NOT NULL,
 sku text NOT NULL, unit_price_minor bigint NOT NULL CHECK(unit_price_minor>=0), quantity integer NOT NULL CHECK(quantity BETWEEN 1 AND 10),
 UNIQUE(order_id,variant_id)
);
CREATE INDEX IF NOT EXISTS order_items_order ON order_items(order_id);
CREATE TABLE IF NOT EXISTS payment_events (
 id text PRIMARY KEY, type text NOT NULL, order_id uuid REFERENCES orders(id), processed_at timestamptz NOT NULL DEFAULT now()
);
