import { promises as fs } from "fs";
import path from "path";

export interface BlogPost {
    id: string;
    slug: string;
    title: string;
    content: string;
    featuredImage: string;
    galleryImages: string[];
    publishDate: string;
    status: "draft" | "published";
    excerpt: string;
    categoryId?: string;
}

const dbPath = path.join(process.cwd(), "data", "posts.json");

export async function getPosts(): Promise<BlogPost[]> {
    try {
        const data = await fs.readFile(dbPath, "utf-8");
        return JSON.parse(data);
    } catch (e: any) {
        if (e.code === 'ENOENT') {
            await fs.mkdir(path.dirname(dbPath), { recursive: true });
            await fs.writeFile(dbPath, "[]", "utf-8");
            return [];
        }
        throw e;
    }
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
    const posts = await getPosts();
    return posts.find(p => p.slug === slug) || null;
}

export async function getPost(id: string): Promise<BlogPost | null> {
    const posts = await getPosts();
    return posts.find(p => p.id === id) || null;
}

export async function savePost(post: BlogPost): Promise<void> {
    const posts = await getPosts();
    const existingIndex = posts.findIndex(p => p.id === post.id);
    if (existingIndex >= 0) {
        posts[existingIndex] = post;
    } else {
        posts.push(post);
    }
    // Sort posts by descending publish date
    posts.sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime());
    await fs.writeFile(dbPath, JSON.stringify(posts, null, 2), "utf-8");
}

export async function deletePost(id: string): Promise<void> {
    const posts = await getPosts();
    const updated = posts.filter(p => p.id !== id);
    await fs.writeFile(dbPath, JSON.stringify(updated, null, 2), "utf-8");
}

/* ---------------- CATEGORIES ---------------- */

export interface BlogCategory {
    id: string;
    name: string;
    slug: string;
    description: string;
}

const catDbPath = path.join(process.cwd(), "data", "categories.json");

export async function getCategories(): Promise<BlogCategory[]> {
    try {
        const data = await fs.readFile(catDbPath, "utf-8");
        return JSON.parse(data);
    } catch (e: any) {
        if (e.code === 'ENOENT') {
            await fs.mkdir(path.dirname(catDbPath), { recursive: true });
            await fs.writeFile(catDbPath, "[]", "utf-8");
            return [];
        }
        throw e;
    }
}

export async function saveCategory(category: BlogCategory): Promise<void> {
    const cats = await getCategories();
    const existingIndex = cats.findIndex(c => c.id === category.id);
    if (existingIndex >= 0) {
        cats[existingIndex] = category;
    } else {
        cats.push(category);
    }
    await fs.writeFile(catDbPath, JSON.stringify(cats, null, 2), "utf-8");
}

export async function deleteCategory(id: string): Promise<void> {
    const cats = await getCategories();
    const updated = cats.filter(c => c.id !== id);
    await fs.writeFile(catDbPath, JSON.stringify(updated, null, 2), "utf-8");
}
