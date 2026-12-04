import { handleGiftEnquiry } from "@/lib/gift-enquiry-http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export function POST(request: Request) {
  return handleGiftEnquiry(request);
}
