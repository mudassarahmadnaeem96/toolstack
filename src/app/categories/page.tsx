"use client";

import { useStore } from "@/lib/store";
import Link from "next/link";
import { Folder } from "lucide-react";

export default function CategoriesPage() {
    const { categories, tools } = useStore();

    return (
        <div className="container mx-auto px-4 py-12 md:py-24 space-y-16">
            <div className="space-y-4">
                <h1 className="text-4xl font-extrabold tracking-tight">All Categories</h1>
                <p className="text-xl text-muted-foreground">
                    Browse our collection of free browser-based tools by category.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {categories.map((category) => {
                    const count = tools.filter((t) => t.categoryId === category.id).length;
                    return (
                        <Link
                            key={category.id}
                            href={`/categories/${category.id}`}
                            className="group flex flex-col p-6 rounded-xl border bg-card text-card-foreground shadow-sm hover:shadow-md transition-all duration-200"
                        >
                            <div className="flex items-center space-x-4 mb-4">
                                <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                    <Folder className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-xl">{category.name}</h3>
                                    <span className="text-sm font-medium text-muted-foreground">{count} tools</span>
                                </div>
                            </div>
                            <p className="text-muted-foreground flex-1">
                                {category.description}
                            </p>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
