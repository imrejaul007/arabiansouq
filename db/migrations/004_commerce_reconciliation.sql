-- Apply before deploying the fair reconciliation worker. Existing orders are
-- immediately eligible; a failed worker's two-minute lease expires naturally.
ALTER TABLE orders
  ADD COLUMN IF NOT EXISTS reconciliation_attempted_at timestamptz;

CREATE INDEX IF NOT EXISTS orders_reconciliation_queue
  ON orders (reconciliation_attempted_at ASC NULLS FIRST, reserved_until, id)
  WHERE status = 'pending_payment';
