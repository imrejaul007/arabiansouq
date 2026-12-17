-- An explicit public price release does not grant checkout or stock.
ALTER TABLE products ADD COLUMN enquiry_listing boolean NOT NULL DEFAULT false;
