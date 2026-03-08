"use client";

import { useStore } from "@/lib/store";
import { ToolCard } from "@/components/tool-card";
import { notFound } from "next/navigation";
import { use } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = use(params);
    const { categories, tools } = useStore();

    const category = categories.find((c) => c.id === slug);
    if (!category) {
        notFound();
    }

    const categoryTools = tools.filter((t) => t.categoryId === category.id);

    return (
        <div className="container mx-auto px-4 py-12 md:py-24 space-y-10">
            <div>
                <Link href="/categories" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground mb-6 transition-colors">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Categories
                </Link>
                <h1 className="text-4xl font-extrabold tracking-tight mb-4">{category.name}</h1>
                <p className="text-xl text-muted-foreground">
                    {category.description}
                </p>
            </div>

            {categoryTools.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {categoryTools.map((tool) => (
                        <ToolCard key={tool.id} tool={tool} />
                    ))}
                </div>
            ) : (
                <div className="py-24 text-center border rounded-xl bg-card border-dashed">
                    <p className="text-lg text-muted-foreground">No tools available in this category yet.</p>
                </div>
            )}
        </div>
    );
}
