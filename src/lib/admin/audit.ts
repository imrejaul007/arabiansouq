import "server-only";
import { randomUUID } from "node:crypto";
import type { DatabaseClient } from "../db";

export async function writeAudit(
  client: DatabaseClient,
  action: string,
  entityType: string,
  entityId: string,
  details: unknown,
) {
  await client.query(
    "INSERT INTO audit_log(id,actor,action,entity_type,entity_id,details) VALUES($1,'owner',$2,$3,$4,$5::jsonb)",
    [randomUUID(), action, entityType, entityId, JSON.stringify(details)],
  );
}
