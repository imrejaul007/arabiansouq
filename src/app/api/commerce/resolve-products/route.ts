import { handleProductResolutionRequest } from "@/lib/product-resolution";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export function GET(request: Request) {
  return handleProductResolutionRequest(request);
}
