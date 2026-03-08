import { NextResponse } from "next/server";
import { getPosts, savePost, BlogPost } from "@/lib/db";
import { isAdmin } from "@/lib/session";

export async function GET() {
    try {
        const posts = await getPosts();
        return NextResponse.json(posts);
    } catch (e) {
        return NextResponse.json({ error: "Failed to load posts" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    if (!(await isAdmin())) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const body = await req.json();
        const newPost: BlogPost = {
            id: crypto.randomUUID(),
            slug: body.slug,
            title: body.title,
            content: body.content,
            featuredImage: body.featuredImage || "",
            galleryImages: body.galleryImages || [],
            publishDate: body.publishDate || new Date().toISOString(),
            status: body.status || "draft",
            excerpt: body.excerpt || ""
        };

        await savePost(newPost);
        return NextResponse.json(newPost);
    } catch (e) {
        return NextResponse.json({ error: "Failed to create post" }, { status: 500 });
    }
}
