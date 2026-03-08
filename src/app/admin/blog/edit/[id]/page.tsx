"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { Save, ArrowLeft, Image as ImageIcon } from "lucide-react";
import Link from "next/link";

export default function EditBlogPost({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const router = useRouter();
    const [title, setTitle] = useState("");
    const [slug, setSlug] = useState("");
    const [content, setContent] = useState("");
    const [excerpt, setExcerpt] = useState("");
    const [status, setStatus] = useState("draft");
    const [publishDate, setPublishDate] = useState("");
    const [featuredImage, setFeaturedImage] = useState("");
    const [galleryImages, setGalleryImages] = useState<string[]>([]);
    const [isSaving, setIsSaving] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchPost = async () => {
            const res = await fetch(`/api/posts`);
            if (res.ok) {
                const posts = await res.json();
                const post = posts.find((p: any) => p.id === id);
                if (post) {
                    setTitle(post.title);
                    setSlug(post.slug);
                    setContent(post.content);
                    setExcerpt(post.excerpt || "");
                    setStatus(post.status);
                    setFeaturedImage(post.featuredImage || "");
                    setGalleryImages(post.galleryImages || []);
                    setPublishDate(post.publishDate);
                }
            }
            setIsLoading(false);
        };
        fetchPost();
    }, [id]);

    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setTitle(value);
        if (!slug) {
            setSlug(value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''));
        }
    };

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const formData = new FormData();
        formData.append("file", file);

        try {
            const res = await fetch("/api/upload", {
                method: "POST",
                body: formData
            });
            const data = await res.json();
            if (data.url) setFeaturedImage(data.url);
        } catch (e) {
            alert("Image upload failed.");
        }
    };

    const handleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        if (files.length === 0) return;

        try {
            const urls: string[] = [];
            for (const file of files) {
                const formData = new FormData();
                formData.append("file", file);
                const res = await fetch("/api/upload", { method: "POST", body: formData });
                const data = await res.json();
                if (data.url) urls.push(data.url);
            }
            setGalleryImages(prev => [...prev, ...urls]);
        } catch (e) {
            alert("Gallery upload failed.");
        }
    };

    const handleSave = async (forceStatus?: "draft" | "published") => {
        if (!title.trim() || !slug.trim() || !content.trim()) {
            alert("Title, slug, and content are required.");
            return;
        }

        const finalStatus = forceStatus || status;
        setIsSaving(true);
        setStatus(finalStatus);

        try {
            const res = await fetch(`/api/posts/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    title, slug, content, excerpt, status: finalStatus, featuredImage, galleryImages, publishDate
                })
            });

            if (res.ok) {
                router.push("/admin/blog");
                router.refresh();
            } else {
                alert("Failed to save post");
            }
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) return <div className="p-8 text-center text-muted-foreground">Loading post...</div>;

    return (
        <div className="space-y-8 max-w-4xl mx-auto pb-24">
            <div className="flex items-center justify-between gap-4">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <Link href="/admin/blog" className="p-2 border rounded-md hover:bg-muted transition-colors inline-block w-fit">
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <h1 className="text-3xl font-bold tracking-tight">Edit Post</h1>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => handleSave("draft")}
                        disabled={isSaving}
                        className="flex items-center justify-center px-4 py-2 border bg-background text-foreground font-medium rounded-md hover:bg-muted transition-colors disabled:opacity-50"
                    >
                        Save as Draft
                    </button>
                    <button
                        onClick={() => handleSave("published")}
                        disabled={isSaving}
                        className="flex items-center justify-center gap-2 px-6 py-2 bg-primary text-primary-foreground font-medium rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50"
                    >
                        <Save className="h-4 w-4" />
                        {isSaving ? "Publishing..." : "Publish Now"}
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-6">
                    <div className="bg-card p-6 border rounded-xl space-y-4 shadow-sm">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Post Title</label>
                            <input
                                type="text"
                                value={title}
                                onChange={handleTitleChange}
                                placeholder="Enter post title..."
                                className="w-full bg-background border px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Content (Markdown supported)</label>
                            <textarea
                                value={content}
                                onChange={e => setContent(e.target.value)}
                                placeholder="Write your post content here using Markdown..."
                                className="w-full h-[500px] bg-background border px-4 py-4 rounded-md focus:outline-none focus:ring-2 focus:ring-primary font-mono text-sm resize-y"
                            />
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-card p-6 border rounded-xl space-y-4 shadow-sm">
                        <h3 className="font-semibold border-b pb-2">Publishing</h3>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-muted-foreground">URL Slug</label>
                            <input
                                type="text"
                                value={slug}
                                onChange={e => setSlug(e.target.value)}
                                className="w-full bg-background border px-3 py-1.5 text-sm rounded-md focus:outline-none focus:ring-1 focus:ring-primary"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-muted-foreground">Status</label>
                            <select
                                value={status}
                                onChange={e => setStatus(e.target.value)}
                                className="w-full bg-background border px-3 py-1.5 text-sm rounded-md focus:outline-none focus:ring-1 focus:ring-primary appearance-none"
                            >
                                <option value="draft">Draft</option>
                                <option value="published">Published</option>
                            </select>
                        </div>
                    </div>

                    <div className="bg-card p-6 border rounded-xl space-y-4 shadow-sm">
                        <h3 className="font-semibold border-b pb-2">Meta & SEO</h3>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-muted-foreground">Excerpt (for cards & meta)</label>
                            <textarea
                                value={excerpt}
                                onChange={e => setExcerpt(e.target.value)}
                                className="w-full bg-background border px-3 py-2 text-sm rounded-md focus:outline-none focus:ring-1 focus:ring-primary h-24 resize-none"
                            />
                        </div>
                    </div>

                    <div className="bg-card p-6 border rounded-xl space-y-4 shadow-sm">
                        <h3 className="font-semibold border-b pb-2">Featured Image</h3>
                        {featuredImage ? (
                            <div className="space-y-2">
                                <img src={featuredImage} alt="Featured" className="w-full rounded-md object-cover max-h-40" />
                                <button onClick={() => setFeaturedImage("")} className="text-xs text-destructive hover:underline">Remove image</button>
                            </div>
                        ) : (
                            <div className="border border-dashed border-border rounded-lg p-6 flex flex-col items-center justify-center text-center space-y-2">
                                <div className="p-2 bg-primary/10 rounded-full text-primary">
                                    <ImageIcon className="w-5 h-5" />
                                </div>
                                <div className="text-sm font-medium">Upload Image</div>
                                <input type="file" accept="image/*" onChange={handleImageUpload} className="text-xs w-full mt-2" />
                            </div>
                        )}
                    </div>

                    <div className="bg-card p-6 border rounded-xl space-y-4 shadow-sm">
                        <h3 className="font-semibold border-b pb-2">Image Gallery</h3>
                        <div className="grid grid-cols-2 gap-2">
                            {galleryImages.map((img, i) => (
                                <div key={i} className="relative group">
                                    <img src={img} alt={`Gallery ${i}`} className="w-full h-24 rounded-md object-cover" />
                                    <button
                                        onClick={() => setGalleryImages(prev => prev.filter((_, index) => index !== i))}
                                        className="absolute top-1 right-1 bg-destructive text-destructive-foreground text-xs p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                        Remove
                                    </button>
                                </div>
                            ))}
                        </div>
                        <div className="border border-dashed border-border rounded-lg p-4 flex flex-col items-center justify-center text-center space-y-2">
                            <div className="text-sm font-medium">Add to Gallery</div>
                            <input type="file" accept="image/*" multiple onChange={handleGalleryUpload} className="text-xs w-full mt-2" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
