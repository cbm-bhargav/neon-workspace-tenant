import { NextResponse } from "next/server";
import { getPrismaClient } from "@/lib/dynamicPrisma";

const dbMap: Record<string, string> = {
  workspace1: process.env.NEON_DB_URL_WORKSPACE_1!,
  workspace2: process.env.NEON_DB_URL_WORKSPACE_2!,
  workspace3: process.env.NEON_DB_URL_WORKSPACE_3!,
};

export async function GET(req: Request) {
  const workspace = req.headers.get("x-workspace");
  if (!workspace || !dbMap[workspace]) {
    return NextResponse.json({ error: "Invalid workspace" }, { status: 400 });
  }

  const prisma = getPrismaClient(dbMap[workspace]);
  const users = await prisma.user.findMany();
  return NextResponse.json(users);
}

export async function POST(req: Request) {
  const workspace = req.headers.get("x-workspace");
  if (!workspace || !dbMap[workspace]) {
    return NextResponse.json({ error: "Invalid workspace" }, { status: 400 });
  }

  const { email, name } = await req.json();
  if (!email) {
    return NextResponse.json({ error: "Email is required" }, { status: 400 });
  }

  const prisma = getPrismaClient(dbMap[workspace]);
  const user = await prisma.user.create({ data: { email, name } });
  return NextResponse.json(user, { status: 201 });
}
