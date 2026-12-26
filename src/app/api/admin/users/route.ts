import { NextRequest, NextResponse } from "next/server";
import {
  addAdminUser,
  deleteAdminUser,
  getAdminUsers,
  updateAdminUser,
} from "@/lib/admin-store";

export async function GET() {
  return NextResponse.json({ users: getAdminUsers() });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      name: string;
      email: string;
      role?: "Buyer" | "Seller" | "Admin";
      verifiedBuyer?: boolean;
    };
    const users = addAdminUser({
      name: body.name || "New User",
      email: body.email || "user@example.com",
      role: body.role || "Buyer",
      verifiedBuyer: Boolean(body.verifiedBuyer),
    });
    return NextResponse.json({ ok: true, users }, { status: 201 });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      id: string;
      verifiedBuyer?: boolean;
      role?: "Buyer" | "Seller" | "Admin";
      name?: string;
    };
    const users = updateAdminUser(body.id, body);
    return NextResponse.json({ ok: true, users });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id") || "";
    const users = deleteAdminUser(id);
    return NextResponse.json({ ok: true, users });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
