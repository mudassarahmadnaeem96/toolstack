import { Metadata } from "next";
import Link from "next/link";
import { getPosts } from "@/lib/db";
import { Calendar, ChevronRight } from "lucide-react";

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
    title: "Blog - ToolStack",
    description: "Read the latest news, tutorials, and updates from the ToolStack team."
};

export default async function BlogListPage() {
    const allPosts = await getPosts();
    const publishedPosts = allPosts.filter(p => p.status === "published");

    return (
        <div className="container mx-auto px-4 py-16 max-w-5xl space-y-12">
            <div className="text-center space-y-4 mb-12">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">ToolStack Blog</h1>
                <p className="text-xl text-muted-foreground">Tutorials, updates, and deep dives into web development.</p>
            </div>

            {publishedPosts.length === 0 ? (
                <div className="text-center p-12 bg-muted/20 rounded-2xl border border-dashed">
                    <p className="text-muted-foreground text-lg">No posts published yet. Check back soon!</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {publishedPosts.map(post => (
                        <Link href={`/blog/${post.slug}`} key={post.id} className="group flex flex-col bg-card border rounded-2xl overflow-hidden hover:border-primary/50 transition-colors shadow-sm hover:shadow-md">
                            <div className="aspect-video w-full bg-muted overflow-hidden relative">
                                {post.featuredImage ? (
                                    <img src={post.featuredImage} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-muted-foreground font-medium bg-secondary/50">
                                        No Image
                                    </div>
                                )}
                            </div>
                            <div className="p-6 flex flex-col flex-1">
                                <div className="text-xs text-muted-foreground font-medium mb-3 flex items-center gap-1.5">
                                    <Calendar className="w-3.5 h-3.5" />
                                    {new Date(post.publishDate).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}
                                </div>
                                <h2 className="text-xl font-bold mb-3 line-clamp-2 group-hover:text-primary transition-colors">{post.title}</h2>
                                <p className="text-muted-foreground text-sm line-clamp-3 mb-6 flex-1">
                                    {post.excerpt || "Read more..."}
                                </p>
                                <div className="mt-auto flex items-center text-primary text-sm font-semibold">
                                    Read Article <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
