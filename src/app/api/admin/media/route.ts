import { randomUUID } from "node:crypto";
import { isIP } from "node:net";
import sharp, { type OutputInfo } from "sharp";
import { put, del } from "@vercel/blob";
import { requireAdminRequest } from "@/lib/admin/auth";
import {
  adminResponse,
  adminErrorResponse,
  requireAdminOrigin,
} from "@/lib/admin/http";
import { AdminError } from "@/lib/admin/errors";
import { consumeRateLimit } from "@/lib/rate-limit";
import { query } from "@/lib/db";

export const runtime = "nodejs";
export const maxDuration = 30;
const MAX_IMAGE_BYTES = 3 * 1024 * 1024;

async function boundedFormData(request: Request): Promise<FormData> {
  const type = request.headers.get("content-type");
  if (!type?.startsWith("multipart/form-data;") || !request.body)
    throw new AdminError("INVALID_INPUT", 400);
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_IMAGE_BYTES + 128 * 1024) {
        await reader.cancel();
        throw new AdminError("INVALID_INPUT", 413);
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const body = Buffer.concat(chunks);
  try {
    return await new Response(body, {
      headers: { "Content-Type": type },
    }).formData();
  } catch {
    throw new AdminError("INVALID_INPUT", 400);
  }
}

export async function POST(request: Request) {
  try {
    requireAdminOrigin(request);
    await requireAdminRequest(request);
    if (!process.env.BLOB_READ_WRITE_TOKEN)
      throw new AdminError("UNAVAILABLE", 503);
    const rawIp =
      process.env.VERCEL === "1"
        ? request.headers.get("x-vercel-forwarded-for")?.trim()
        : undefined;
    const ip = rawIp && isIP(rawIp) ? rawIp : "unidentified";
    const limit = await consumeRateLimit(`admin-media:${ip}`, 20, 900);
    if (!limit.allowed) throw new AdminError("RATE_LIMITED", 429);
    const form = await boundedFormData(request);
    const file = form.get("file");
    if (
      !(file instanceof File) ||
      file.size < 1 ||
      file.size > MAX_IMAGE_BYTES ||
      !["image/jpeg", "image/png", "image/webp"].includes(file.type)
    )
      throw new AdminError("INVALID_INPUT", 400);
    const input = Buffer.from(await file.arrayBuffer());
    let output: { data: Buffer; info: OutputInfo };
    try {
      const pipeline = sharp(input, {
        limitInputPixels: 25_000_000,
        animated: false,
      });
      const metadata = await pipeline.metadata();
      if (
        !metadata.format ||
        !["jpeg", "png", "webp"].includes(metadata.format) ||
        (metadata.pages ?? 1) !== 1
      )
        throw new Error("Unsupported image.");
      output = await pipeline
        .rotate()
        .resize(2048, 2048, { fit: "inside", withoutEnlargement: true })
        .webp({ quality: 86 })
        .toBuffer({ resolveWithObject: true });
    } catch {
      throw new AdminError("INVALID_INPUT", 400);
    }
    const blob = await put(`products/${randomUUID()}.webp`, output.data, {
      access: "public",
      contentType: "image/webp",
      addRandomSuffix: true,
      allowOverwrite: false,
    });
    try {
      await query(
        "INSERT INTO audit_log (actor, action, entity_type, entity_id, details) VALUES ($1,$2,$3,$4,$5::jsonb)",
        [
          "owner",
          "media.upload",
          "media",
          blob.pathname,
          JSON.stringify({
            url: blob.url,
            width: output.info.width,
            height: output.info.height,
            bytes: output.data.length,
          }),
        ],
      );
    } catch (error) {
      await del(blob.url).catch(() => undefined);
      throw error;
    }
    return adminResponse(
      { url: blob.url, width: output.info.width, height: output.info.height },
      201,
    );
  } catch (error) {
    return adminErrorResponse(error);
  }
}
