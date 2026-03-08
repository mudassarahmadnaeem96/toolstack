import { Metadata } from "next";
import { getPostBySlug, getPosts } from "@/lib/db";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Link from "next/link";
import { Calendar, ArrowLeft, ChevronRight } from "lucide-react";
import { ShareButton } from "@/components/share-button";

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const post = await getPostBySlug(slug);

    if (!post || post.status !== "published") return { title: "Not Found" };

    return {
        title: `${post.title} | ToolStack Blog`,
        description: post.excerpt || post.content.substring(0, 150),
        openGraph: {
            title: post.title,
            description: post.excerpt,
            type: "article",
            publishedTime: post.publishDate,
            images: post.featuredImage ? [post.featuredImage] : [],
        },
        alternates: {
            canonical: `https://toolstack.dev/blog/${post.slug}`
        }
    };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = await getPostBySlug(slug);

    if (!post || post.status !== "published") {
        notFound();
    }

    // JSON-LD Schema
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        image: post.featuredImage ? [post.featuredImage] : [],
        datePublished: post.publishDate,
        dateModified: post.publishDate,
        author: [{
            "@type": "Organization",
            name: "ToolStack",
            url: "https://toolstack.dev"
        }]
    };

    const allPosts = await getPosts();
    const relatedPosts = allPosts.filter(p => p.status === "published" && p.id !== post.id).slice(0, 2);

    return (
        <div className="container mx-auto px-4 py-16 max-w-4xl space-y-12">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

            <div className="space-y-6 text-center max-w-3xl mx-auto">
                <div className="flex items-center justify-center gap-4 text-sm font-medium text-muted-foreground">
                    <Link href="/blog" className="hover:text-primary transition-colors flex items-center gap-1">
                        <ArrowLeft className="w-4 h-4" /> Back to Blog
                    </Link>
                    <span>•</span>
                    <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {new Date(post.publishDate).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">{post.title}</h1>
            </div>

            {post.featuredImage && (
                <div className="aspect-video w-full rounded-2xl overflow-hidden border bg-muted/20 relative shadow-sm">
                    <img src={post.featuredImage} alt={post.title} className="w-full h-full object-cover" />
                </div>
            )}

            <article className="prose prose-lg dark:prose-invert max-w-none mx-auto py-8">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {post.content}
                </ReactMarkdown>
            </article>

            {post.galleryImages && post.galleryImages.length > 0 && (
                <div className="py-8 border-t space-y-6">
                    <h3 className="text-2xl font-bold">Gallery</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {post.galleryImages.map((img, i) => (
                            <div key={i} className="aspect-square rounded-xl overflow-hidden border bg-muted">
                                <img src={img} alt={`Gallery ${i}`} className="w-full h-full object-cover hover:scale-105 transition-transform" />
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <div className="border-t border-b py-8 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-xl">
                        T
                    </div>
                    <div>
                        <div className="font-bold">ToolStack Team</div>
                        <div className="text-sm text-muted-foreground">Building fast & private web tools</div>
                    </div>
                </div>
                <ShareButton title={post.title} url={`/blog/${post.slug}`} />
            </div>

            {/* Related Articles */}
            {relatedPosts.length > 0 && (
                <div className="pt-8 space-y-8">
                    <h3 className="text-2xl font-bold">Related Articles</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {relatedPosts.map(rp => (
                            <Link href={`/blog/${rp.slug}`} key={rp.id} className="group flex bg-card border rounded-2xl overflow-hidden hover:border-primary/50 transition-colors shadow-sm">
                                <div className="p-6 flex flex-col flex-1">
                                    <div className="text-xs text-muted-foreground font-medium mb-2 flex items-center gap-1.5">
                                        <Calendar className="w-3.5 h-3.5" />
                                        {new Date(rp.publishDate).toLocaleDateString()}
                                    </div>
                                    <h4 className="font-bold mb-2 group-hover:text-primary transition-colors">{rp.title}</h4>
                                    <div className="mt-auto flex items-center text-primary text-sm font-semibold">
                                        Read more <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
