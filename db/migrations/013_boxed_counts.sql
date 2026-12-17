-- Finished gift boxes are counted separately from loose components. These
-- counts do not change a recipe or promise stock to automated checkout.
ALTER TABLE variants ADD COLUMN boxed_on_hand integer NOT NULL DEFAULT 0
  CHECK (boxed_on_hand BETWEEN 0 AND 1000000 AND
        (inventory_mode='components' OR boxed_on_hand=0));
