import { requireAdminRequest } from "@/lib/admin/auth";
import {
  adminErrorResponse,
  adminResponse,
  readAdminJson,
  requireAdminOrigin,
} from "@/lib/admin/http";
import { getAdminEditorial, saveAdminEditorial } from "@/lib/editorial-store";
import { revalidateTag } from "next/cache";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function GET(request: Request) {
  try {
    await requireAdminRequest(request);
    return adminResponse(await getAdminEditorial());
  } catch (error) {
    return adminErrorResponse(error);
  }
}
export async function POST(request: Request) {
  try {
    requireAdminOrigin(request);
    await requireAdminRequest(request);
    const result = await saveAdminEditorial(
      await readAdminJson(request, 262144),
    );
    revalidateTag("arabian-editorial", { expire: 0 });
    return adminResponse(result);
  } catch (error) {
    return adminErrorResponse(error);
  }
}
