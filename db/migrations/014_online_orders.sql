-- An online submission is pending merchant acceptance. No payment or reservation.
CREATE TABLE public.online_orders (
  request_id uuid PRIMARY KEY REFERENCES public.gift_enquiries(request_id) ON DELETE CASCADE,
  variant_id uuid NOT NULL,
  product_name text NOT NULL,
  option_name text NOT NULL,
  unit_minor bigint NOT NULL CHECK (unit_minor > 0),
  quantity integer NOT NULL CHECK (quantity BETWEEN 1 AND 9999999),
  city text NOT NULL CHECK (length(city) BETWEEN 1 AND 90),
  requested_date date,
  design boolean NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
DO $$
BEGIN
  IF EXISTS (SELECT FROM pg_roles WHERE rolname = 'arabian_app') THEN
    GRANT SELECT, INSERT ON public.online_orders TO arabian_app;
  END IF;
END
$$;
