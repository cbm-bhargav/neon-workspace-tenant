import { NextResponse } from "next/server";
import { getPrismaClient } from "@/lib/dynamicPrisma";

const dbMap: Record<string, string> = {
  workspace1: process.env.NEON_DB_URL_WORKSPACE_1!,
  workspace2: process.env.NEON_DB_URL_WORKSPACE_2!,
  workspace3: process.env.NEON_DB_URL_WORKSPACE_3!,
};

export async function GET(req: Request, { params }: { params: { id: string } }) {
  const workspace = req.headers.get("x-workspace");
  if (!workspace || !dbMap[workspace]) {
    return NextResponse.json({ error: "Invalid workspace" }, { status: 400 });
  }

  const prisma = getPrismaClient(dbMap[workspace]);
  const user = await prisma.user.findUnique({ where: { id: Number(params.id) } });
  return NextResponse.json(user);
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const workspace = req.headers.get("x-workspace");
  if (!workspace || !dbMap[workspace]) {
    return NextResponse.json({ error: "Invalid workspace" }, { status: 400 });
  }

  const { email, name } = await req.json();
  const prisma = getPrismaClient(dbMap[workspace]);
  const updated = await prisma.user.update({
    where: { id: Number(params.id) },
    data: { email, name },
  });
  return NextResponse.json(updated);
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const workspace = req.headers.get("x-workspace");
  if (!workspace || !dbMap[workspace]) {
    return NextResponse.json({ error: "Invalid workspace" }, { status: 400 });
  }

  const prisma = getPrismaClient(dbMap[workspace]);
  await prisma.user.delete({ where: { id: Number(params.id) } });
  return NextResponse.json({ success: true });
}
