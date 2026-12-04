# Neon database operations

Arabian SouQ uses a dedicated Neon PostgreSQL project connected under the **Rejaul** account. Application hosting and image storage remain in the **ReZ** Vercel project. The database contains the native catalogue, inventory, orders, merchant content, owner credentials/sessions, rate limits and audit records.

## Provisioned infrastructure

| Item                    | Value                                |
| ----------------------- | ------------------------------------ |
| Neon project            | Arabian SouQ — `misty-pine-48622289` |
| Cloud and region        | AWS `us-east-1`                      |
| PostgreSQL version      | 18                                   |
| Database                | `arabiansouq`                        |
| Production branch       | `br-fragrant-bread-bb4e0fj5`         |
| Development branch      | `br-withered-field-bbya7wfb`         |
| Production runtime role | `arabian_app`                        |

Project and branch identifiers are routing information, not credentials. Connection strings, role passwords, API tokens and owner setup tokens must remain outside source control and documentation.

### Evidence and activation state

The release operator verified **both development and production** with the three exact committed migrations `001_catalogue.sql`, `002_commerce.sql` and `003_admin.sql`, then the founding-brand seed. The initial baseline on each branch, before production owner activation, was **4 brands, 0 products, 0 orders and 0 owner credentials**. No sellable inventory or owner password was invented at that checkpoint.

Production migrations, restricted-role grants and the sensitive pooled `DATABASE_URL` in ReZ's production environment are verified. The production deployment at the catalogue-import checkpoint was `dpl_Gr9H4NBhTvUfPwnNGpaWC8NeYGMa`, from source commit `120b99d4fe45137c3c10dcfcb821243665ba1ca3`, and was READY. Its public health request returned HTTP 200 with `database.configured=true` and `database.reachable=true`; native runtime connectivity is verified.

Production owner activation completed on **2 December 2026 (Asia/Kolkata)** through the existing `POST /api/admin/setup` endpoint. The singleton owner credential is stored in the database as a salted scrypt hash. A fresh sign-in, all seven authenticated admin read APIs (`overview`, `products`, `brands`, `orders`, `settings`, `pages` and `audit`), and sign-out were verified. The signed-out admin status reports `setupAvailable=false`. No plaintext owner password or setup token was saved to files or committed to Git.

The owner-requested live sample import then created **16 products and 57 variants**, all samples with zero stock and reservations. Authenticated read-back matched the prepared bilingual fields and prices. The admin reports four active brands, 16 samples, no real products and no orders. [DEMO_CATALOGUE.md](DEMO_CATALOGUE.md) and its linked receipt record the exact batch. The development baseline was not modified by this import.

The second sample batch and Ramadan release preflight now show **32 sample products, 99 variants, no positive available stock, zero orders and one existing owner credential**. No checkout settings or seller policy documents are saved at that preflight. The Ramadan migration and editorial seed preserve these records. See `DEMO_CATALOGUE_BATCH_02.md` and `RAMADAN-IMPLEMENTATION.md`.

The used `ADMIN_SETUP_TOKEN_HASH` environment variable remains configured. The database singleton prevents another setup claim; removal of the obsolete environment value remains future deployment maintenance. At the catalogue-import checkpoint, production checkout and indexing remained disabled. The Ramadan release separates published editorial indexing from sales readiness. Development authentication was left untouched, and Preview owner authentication remains disabled. These HTTP checks do not claim completed browser/mobile interactions or live sales readiness. See [VERIFICATION.md](VERIFICATION.md).

## Roles and connection boundaries

| Identity                            | Intended responsibility                                                                                                                                                                                                     |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Database owner / migration operator | Apply reviewed migrations and explicit grants in a controlled maintenance session. These credentials do not belong in the running storefront.                                                                               |
| `arabian_app`                       | Execute runtime catalogue, content, order, session and rate-limit operations through the application; use the pooled connection for the correct branch. It must not own the schema or be able to create roles or databases. |
| Store owner                         | Sign in to the Arabian SouQ dashboard through its application session. This account does not receive a PostgreSQL password or database-owner rights.                                                                        |

The production role was verified as non-superuser, without create-role, create-database, replication, bypass-RLS or role memberships, and without schema CREATE. Its exact application grants are recorded below. Initial runtime baseline reads, before owner activation, returned four brands and no products, orders or owners. Permission checks confirmed it cannot edit audit entries, delete orders or write migration records. Future migrations must add explicit grants for new objects; broad default privileges for future tables and sequences were revoked.

Vercel's private `DATABASE_URL` must use the application role's **pooled URL** for its assigned branch. The Node application creates a bounded `pg` pool and uses one checked-out connection for each transaction. Remote connections verify the server certificate; weakening TLS is not a connection fix. `DATABASE_SSL_CA` is only for a service that requires an additional trusted CA.

The migration runner reads `DATABASE_URL`, like the application. Run it in a controlled operator session with the intended branch and migration credentials. Do not substitute the database owner's connection into the ordinary Vercel runtime merely to run a migration. Use the dedicated operator connection supplied for that branch and keep it out of shell history and logs.

### Reproducible runtime permission runbook

Use the **database owner/migration identity** on the intended branch. Create the login and manage its password through the approved private credential workflow; no password belongs in this SQL or in Vercel's migration configuration. Confirm that `arabian_app` has no privileged role attributes or memberships before granting runtime access. Apply this permission set after migrations, in one transaction:

```sql
BEGIN;
REVOKE ALL PRIVILEGES ON ALL TABLES IN SCHEMA public FROM arabian_app;
REVOKE ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public FROM arabian_app;
REVOKE CREATE ON SCHEMA public FROM arabian_app;
GRANT USAGE ON SCHEMA public TO arabian_app;

GRANT SELECT, INSERT, UPDATE ON
  public.brands, public.products, public.variants,
  public.orders, public.commerce_settings TO arabian_app;
GRANT SELECT, INSERT ON
  public.admin_credentials, public.order_items, public.audit_log TO arabian_app;
GRANT SELECT, INSERT, DELETE ON public.admin_sessions TO arabian_app;
GRANT SELECT, INSERT, UPDATE ON public.editorial_entries TO arabian_app;
GRANT SELECT, INSERT ON public.editorial_revisions TO arabian_app;
GRANT SELECT, INSERT ON public.gift_enquiries TO arabian_app;
GRANT SELECT, INSERT, DELETE ON public.variant_components TO arabian_app;
GRANT SELECT, INSERT ON public.order_item_components, public.order_inventory TO arabian_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.rate_limits TO arabian_app;
GRANT INSERT ON public.payment_events TO arabian_app;
GRANT SELECT (id) ON public.payment_events TO arabian_app;
GRANT USAGE ON SEQUENCE public.order_number_seq TO arabian_app;
ALTER DEFAULT PRIVILEGES FOR ROLE arabian_owner IN SCHEMA public
  REVOKE ALL PRIVILEGES ON TABLES FROM arabian_app;
ALTER DEFAULT PRIVILEGES FOR ROLE arabian_owner IN SCHEMA public
  REVOKE ALL PRIVILEGES ON SEQUENCES FROM arabian_app;
COMMIT;
```

Default privileges apply to the identity creating future objects. Run those statements as the same migration owner, or explicitly target that owner with `FOR ROLE` when using an authorized administration identity. Repeat the review if the migration identity changes. Do not grant membership in the database owner role to work around missing access.

Read back the role attributes and memberships:

```sql
SELECT rolname, rolsuper, rolcreatedb, rolcreaterole,
       rolreplication, rolbypassrls
FROM pg_roles WHERE rolname = 'arabian_app';

SELECT parent.rolname AS inherited_role
FROM pg_auth_members membership
JOIN pg_roles parent ON parent.oid = membership.roleid
JOIN pg_roles member ON member.oid = membership.member
WHERE member.rolname = 'arabian_app';
```

The five capability flags must be false and the membership query must return no rows. Check the narrow and forbidden privileges without modifying merchant data:

```sql
SELECT
  has_schema_privilege('arabian_app','public','CREATE') AS schema_create,
  has_table_privilege('arabian_app','public.audit_log','UPDATE') AS audit_update,
  has_table_privilege('arabian_app','public.audit_log','DELETE') AS audit_delete,
  has_table_privilege('arabian_app','public.orders','DELETE') AS orders_delete,
  has_table_privilege('arabian_app','public.schema_migrations','INSERT') AS migration_insert,
  has_table_privilege('arabian_app','public.payment_events','SELECT') AS payment_events_full_select,
  has_column_privilege('arabian_app','public.payment_events','id','SELECT') AS payment_event_id_select,
  has_sequence_privilege('arabian_app','public.order_number_seq','USAGE') AS order_number_usage;
```

The first six checks must be false; the final two must be true. Verify required table grants as well, and run application operations using the runtime identity. These checks complement the owner/session/origin controls in the application; they do not create per-brand or per-customer database roles.

Compare the database's `schema_migrations` records using the operator identity with `sha256sum db/migrations/*.sql`. The verified three-file baseline is:

| Migration           | SHA-256                                                            |
| ------------------- | ------------------------------------------------------------------ |
| `001_catalogue.sql` | `9834272888f1dffc45b8f9584084816ad51c9fe76465bd785e083d5a15b91c89` |
| `002_commerce.sql`  | `47694c6a26cc7f2dc1ba0b1e4dc774c7a47f567834d08a305b58585f00558675` |
| `003_admin.sql`     | `e454bc7f25111b3410016fe00430e5a13f5b220c52d4f00554c5950f01dbbf92` |

## Branch and release workflow

1. Develop and verify a change against the **development** branch. Confirm the account, project, database and branch before selecting any privileged connection.
2. Add a new numbered SQL migration for schema changes. Run `npm run db:migrate` with the development migration identity. The runner uses an advisory lock, a transaction and recorded checksums. Never edit a migration already applied to either branch.
3. Run `npm test`, typecheck and production build. The test launcher allowlists runtime environment variables, excludes database/payment/authentication/Blob credentials and `NODE_OPTIONS`, and forces all activation gates false. PGlite tests use disposable embedded databases; they do not query either Neon branch. Run deliberate network/database checks separately and record which branch was tested.
4. Point the controlled development or Vercel Preview deployment at development credentials, with separate owner setup, signing secrets and payment test credentials. Keep `LAUNCH_READY=false`. Do not give a general preview deployment the production database URL.
5. Verify the preview's public health response, authenticated admin operations and relevant native order/content flows. Remove or archive test records as appropriate for the test environment; do not label fixtures as merchant-approved stock or policies.
6. Apply the same reviewed migration files to **production** with its migration identity, review runtime grants and deploy the reviewed code with the production application URL and pooled runtime connection. Release code and schema changes; do not replace the production database with development contents.
7. Verify the actual production deployment before handing off owner setup. Preserve existing orders and merchant edits in later releases. Test restores on an isolated branch and confirm the provider's backup/retention settings separately.

The default `npm run db:seed` creates the four founding brand records without overwriting existing records. `npm run db:seed -- --samples` is an explicit development-only option for zero-stock draft examples. Do not run that option against production to make an empty store look stocked.

## Environment and test isolation

| Environment                      | Database and credentials                                                                              | Payment and launch state                                                                           |
| -------------------------------- | ----------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Unit/SQL integration tests       | Disposable PGlite database and synthetic fixtures                                                     | Mocked transport/test fixtures; no merchant account connection                                     |
| Development / controlled Preview | Development branch application role; separate migration identity; unique session/access/setup secrets | Matching payment test key and test webhook secret when configured; indexing off                    |
| Production on ReZ                | Production branch `arabian_app` pooled connection; migration credentials kept out of runtime          | Merchant-owned live keys only after test acceptance; checkout and indexing remain separately gated |

Scope Vercel variables to the intended environment. Do not copy a production `DATABASE_URL`, owner session secret, one-time setup token, checkout-access secret or live payment secret into development. Each webhook signing secret must correspond to that environment's actual endpoint. A test order must never be presented as a live paid order.

Development must not reuse the production owner password or sessions. If an environment is recreated from data containing sessions, setup state or customer records, restrict access and clean that data before making the environment available for testing. The existing development baseline contains no owners or customer orders.

## Owner setup handoff

The production owner claim is complete as of **2 December 2026 (Asia/Kolkata)**, and `setupAvailable=false`. Production `ADMIN_AUTH_ENABLED=true` remains configured; development authentication was not changed and Preview remains disabled. The used `ADMIN_SETUP_TOKEN_HASH` is still configured because the available connector cannot delete it. Its removal is pending future deployment maintenance; the singleton database credential already prevents further setup claims.

For a fresh environment, provision a **one-time setup capability**, not a default owner password. The operator provides the owner with a private HTTPS link such as `https://arabiansouq.vercel.app/en/admin#setup=<private-token>`, or provides the token separately. Only the digest is stored in the deployment environment. Never put the token in query strings, public URLs, screenshots, source control or public status responses.

The owner opens `/en/admin` or `/ar/admin` and chooses a strong password. When setup is available, the private fragment handoff prefills the masked token field and immediately removes the fragment from the address bar. The fragment is not sent in the HTTP request URL and the client does not persist it in browser storage. If setup is unavailable, the token is not used. A separately supplied token can be entered manually. The private link remains a sensitive capability until claimed and must not be shared publicly.

A successful claim creates the database-backed owner credential and disables further use of the setup capability. Confirm that the setup form is no longer available, sign out and sign back in, then remove the no-longer-needed setup-token environment value through the normal deployment procedure. The operator should never choose the owner's password or pre-create a default login. [ADMIN.md](ADMIN.md) describes the authentication boundaries and controlled recovery alternative.

## Verification levels

- **Infrastructure provisioned:** the intended project, branches, database and role exist.
- **Schema verified:** migration checksums and the intended seed/counts were read back from the selected branch.
- **Runtime configured:** Vercel has the intended pooled application connection in the correct environment.
- **Runtime connected:** the exact deployed `/api/health` request returns `database.configured=true` and `database.reachable=true`.
- **Application ready:** the intended admin/public operations succeed with the runtime role, while unauthorized operations and forbidden DDL fail. Owner setup is then completed by the owner.
- **Sales ready:** actual products, stock, bilingual business policies, delivery/tax settings, payment credentials, signed events and a complete processor test have been approved and verified.

A health response reporting only configuration is not proof of connectivity. A successful `SELECT 1` does not prove that all migrations, permissions, payment webhooks, backups or merchant policies are correct. Keep each result in the release record with its environment and deployment reference.

The Neon API reported a history-retention setting of **21,600 seconds (6 hours)** on the current free-plan project. That is an observed configuration value, not a completed restore test or an independently verified recovery guarantee. No restore has been verified. Review retention against the merchant's operational needs and test recovery on an isolated branch before depending on it.

The remaining merchant inputs are the real catalogue and inventory, approved Arabic/English business details and policies, delivery countries/fees, tax treatment, support contacts, and the merchant payment account with its environment-specific keys/webhooks. Automated order email, courier booking and shopper password accounts are not implied by database activation.

## Ramadan schema additions

The upstream `004_commerce_reconciliation.sql` and Ramadan migrations `004_commerce_recovery.sql` through `007_tax_price_mode.sql` add payment-review recovery/reconciliation leases, editorial documents and immutable revisions, fixed gift-set components and historical physical-inventory snapshots, and inclusive-tax order snapshots. Validate the exact files and checksums on an isolated branch before production. The additive grants in `db/runtime-grants.sql` keep historical component/inventory rows and editorial revisions append-only for the runtime identity. This release does not copy test fixtures into production or migrate a preview database over production.

Both `004` files are intentional: they were authored independently and are tracked by their complete filenames and checksums. Their additions are compatible. Keep both unchanged; the migration runner sorts full filenames. The current worker uses the more explicit recovery lease/backoff fields; the earlier attempted-at column remains for migration history and compatibility.
