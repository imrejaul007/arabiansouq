CREATE TABLE public.gift_quote_revisions (
 request_id uuid NOT NULL REFERENCES public.gift_enquiries(request_id) ON DELETE CASCADE,
 revision integer NOT NULL CHECK (revision > 0),
 details jsonb NOT NULL CHECK (jsonb_typeof(details) = 'object'),
 created_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(request_id,revision)
);
DO $$
BEGIN
 IF EXISTS (SELECT FROM pg_roles WHERE rolname='arabian_app') THEN
  GRANT SELECT, INSERT ON public.gift_quote_revisions TO arabian_app;
 END IF;
END
$$;
