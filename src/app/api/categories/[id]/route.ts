import { NextResponse } from "next/server";
import { deleteCategory, saveCategory, getCategories } from "@/lib/db";

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    try {
        const data = await req.json();
        const cats = await getCategories();
        const existing = cats.find(c => c.id === id);
        if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });

        const updated = { ...existing, ...data, id };
        await saveCategory(updated);

        return NextResponse.json(updated);
    } catch (e: any) {
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    try {
        await deleteCategory(id);
        return NextResponse.json({ success: true });
    } catch (e: any) {
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}
