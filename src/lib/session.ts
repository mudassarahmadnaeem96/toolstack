import { cookies } from "next/headers";

const SESSION_NAME = "admin_session";

export async function setAdminSession() {
    (await cookies()).set(SESSION_NAME, "true", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7 // 1 week
    });
}

export async function clearAdminSession() {
    (await cookies()).delete(SESSION_NAME);
}

export async function isAdmin() {
    const session = (await cookies()).get(SESSION_NAME);
    return session?.value === "true";
}
