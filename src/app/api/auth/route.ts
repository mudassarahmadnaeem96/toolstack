import { NextResponse } from "next/server";
import { setAdminSession, clearAdminSession } from "@/lib/session";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { action, username, password } = body;

        if (action === "logout") {
            await clearAdminSession();
            return NextResponse.json({ success: true });
        }

        const validUsername = process.env.ADMIN_USERNAME || "admin";
        const validPassword = process.env.ADMIN_PASSWORD || process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "admin123";

        if (username === validUsername && password === validPassword) {
            await setAdminSession();
            return NextResponse.json({ success: true });
        }

        return NextResponse.json({ success: false, error: "Invalid credentials" }, { status: 401 });
    } catch (e) {
        return NextResponse.json({ success: false, error: "Bad request" }, { status: 400 });
    }
}
