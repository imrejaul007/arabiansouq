-- Apply with the migration owner after numbered migrations.
-- arabian_app is the existing restricted runtime identity, not a migration role.
GRANT SELECT, INSERT, UPDATE ON editorial_entries TO arabian_app;
GRANT SELECT, INSERT ON editorial_revisions TO arabian_app;
GRANT SELECT, INSERT, DELETE ON variant_components TO arabian_app;
GRANT SELECT, INSERT ON order_item_components, order_inventory TO arabian_app;
GRANT SELECT, INSERT ON public.gift_enquiries TO arabian_app;
GRANT SELECT, INSERT ON public.gift_quote_revisions TO arabian_app;
GRANT SELECT, INSERT, DELETE ON public.store_events TO arabian_app;
