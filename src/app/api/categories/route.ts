import { NextResponse } from "next/server";
import { getCategories, saveCategory, BlogCategory } from "@/lib/db";
import { randomUUID } from "crypto";

export async function GET() {
    const cats = await getCategories();
    return NextResponse.json(cats);
}

export async function POST(req: Request) {
    try {
        const data = await req.json();

        const newCat: BlogCategory = {
            id: data.id || randomUUID(),
            name: data.name,
            slug: data.slug,
            description: data.description || ""
        };

        await saveCategory(newCat);
        return NextResponse.json(newCat, { status: 201 });
    } catch (e: any) {
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}
