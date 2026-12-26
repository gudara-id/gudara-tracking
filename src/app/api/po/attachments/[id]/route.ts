import { NextRequest, NextResponse } from "next/server";
import { getDB } from "@/lib/d1";
import { getSession } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getSession();
  if (!session) return new NextResponse("Unauthorized", { status: 401 });

  const id = Number((await params).id);
  if (!Number.isInteger(id) || id <= 0) return new NextResponse("Not found", { status: 404 });

  const attachment = await getDB()
    .prepare("SELECT file_url FROM purchase_order_attachments WHERE id = ?1")
    .bind(id)
    .first<{ file_url: string }>();
  if (!attachment?.file_url) return new NextResponse("Not found", { status: 404 });

  const match = attachment.file_url.match(/^data:(image\/[\w.+-]+);base64,([\s\S]+)$/);
  if (!match) return new NextResponse("Unsupported image", { status: 415 });

  const binary = atob(match[2]);
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  return new NextResponse(bytes, {
    headers: {
      "Content-Type": match[1],
      "Cache-Control": "private, max-age=3600",
      "Content-Length": String(bytes.byteLength),
    },
  });
}
