-- Existing orders keep their original net-price arithmetic. The historic rate
-- is unknown because it was not stored, so it remains NULL rather than guessed.
ALTER TABLE orders
  ADD COLUMN prices_include_tax boolean NOT NULL DEFAULT false,
  ADD COLUMN tax_rate_bps integer CHECK(tax_rate_bps BETWEEN 0 AND 10000);

ALTER TABLE orders DROP CONSTRAINT orders_check;
ALTER TABLE orders ADD CONSTRAINT orders_total_matches_tax_mode CHECK (
  total_minor>0 AND
  total_minor=subtotal_minor+shipping_minor+CASE WHEN prices_include_tax THEN 0 ELSE tax_minor END AND
  (NOT prices_include_tax OR tax_minor<=total_minor)
);
