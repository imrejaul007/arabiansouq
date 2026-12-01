-- Provider-verified recovery and fair, leased reconciliation. No order is
-- marked paid or released by this migration.
ALTER TABLE orders
  ADD COLUMN refund_approved_minor bigint NOT NULL DEFAULT 0
    CHECK (refund_approved_minor >= 0 AND refund_approved_minor <= total_minor),
  ADD COLUMN reconcile_attempts integer NOT NULL DEFAULT 0
    CHECK (reconcile_attempts >= 0),
  ADD COLUMN reconcile_after timestamptz NOT NULL DEFAULT now(),
  ADD COLUMN reconcile_lease_until timestamptz,
  ADD COLUMN reconcile_lease_token uuid,
  ADD COLUMN reconcile_last_error text;

CREATE INDEX orders_reconciliation_queue_idx
  ON orders (reconcile_after, reserved_until, id)
  WHERE status = 'pending_payment';
