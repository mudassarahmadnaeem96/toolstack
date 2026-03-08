import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const seoDbPath = path.join(process.cwd(), "data", "seo.json");

export async function GET() {
    try {
        const data = await fs.readFile(seoDbPath, "utf-8");
        return NextResponse.json(JSON.parse(data));
    } catch (e: any) {
        if (e.code === 'ENOENT') {
            const defaults = {
                title: "ToolStack – Free Browser Tools",
                description: "Fast, private, and free tools that run directly in your browser.",
                ogImage: "",
                twitterCard: "summary_large_image",
                canonicalBase: "https://toolstack.dev"
            };
            await fs.mkdir(path.dirname(seoDbPath), { recursive: true });
            await fs.writeFile(seoDbPath, JSON.stringify(defaults, null, 2), "utf-8");
            return NextResponse.json(defaults);
        }
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const data = await req.json();
        await fs.writeFile(seoDbPath, JSON.stringify(data, null, 2), "utf-8");
        return NextResponse.json(data);
    } catch (e: any) {
        return NextResponse.json({ error: e.message }, { status: 500 });
    }
}
