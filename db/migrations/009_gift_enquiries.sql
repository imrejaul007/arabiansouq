CREATE TABLE public.gift_enquiries (
  request_id uuid PRIMARY KEY CHECK (request_id::text ~ '^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab]'),
  locale text NOT NULL CHECK (locale IN ('ar','en')),
  guide text NOT NULL CHECK (length(guide) BETWEEN 1 AND 120 AND guide ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  email text NOT NULL CHECK (length(email) BETWEEN 3 AND 254),
  message text NOT NULL DEFAULT '' CHECK (length(message) <= 1000),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX gift_enquiries_created_id ON public.gift_enquiries (created_at DESC, request_id DESC);

-- Some development databases use the migration owner as their runtime identity.
-- The existing production runtime needs only append and inbox-read privileges.
DO $$
BEGIN
  IF EXISTS (SELECT FROM pg_roles WHERE rolname = 'arabian_app') THEN
    GRANT SELECT, INSERT ON public.gift_enquiries TO arabian_app;
  END IF;
END
$$;
