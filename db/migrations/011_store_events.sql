CREATE TABLE store_events (
 id uuid PRIMARY KEY, recorded timestamptz NOT NULL DEFAULT now(),
 visit uuid NOT NULL, event text NOT NULL, page text NOT NULL,
 product text NOT NULL, control text NOT NULL, destination text NOT NULL,
 source text NOT NULL, campaign text NOT NULL, device text NOT NULL,
 variant text NOT NULL, quantity integer NOT NULL, amount_minor bigint NOT NULL
);
CREATE INDEX store_events_recent ON store_events(recorded DESC);
