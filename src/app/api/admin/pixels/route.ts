import { requireAdminRequest } from "@/lib/admin/auth";
import {
  adminResponse,
  adminErrorResponse,
  readAdminJson,
  requireAdminOrigin,
} from "@/lib/admin/http";
import { pixels } from "@/lib/pixels";
import { query } from "@/lib/db";
export async function POST(request: Request) {
  try {
    requireAdminOrigin(request);
    await requireAdminRequest(request);
    const settings = pixels.safeParse(await readAdminJson(request, 512));
    if (!settings.success) return adminResponse({ error: "Invalid IDs" }, 400);
    await query(
      "insert into commerce_settings(key,value) values('pixels',$1::jsonb) on conflict(key) do update set value=excluded.value,updated_at=now()",
      [JSON.stringify(settings.data)],
    );
    return adminResponse({ saved: true });
  } catch (error) {
    return adminErrorResponse(error);
  }
}
