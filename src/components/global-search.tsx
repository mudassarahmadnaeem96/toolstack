"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { useStore } from "@/lib/store";
import Link from "next/link";
import * as icons from "lucide-react";

export function GlobalSearch() {
    const [query, setQuery] = useState("");
    const { tools } = useStore();

    const results =
        query.trim() === ""
            ? []
            : tools.filter(
                (t) =>
                    t.name.toLowerCase().includes(query.toLowerCase()) ||
                    t.description.toLowerCase().includes(query.toLowerCase())
            ).slice(0, 5); // Limit to top 5 results

    return (
        <div className="relative w-full max-w-2xl mx-auto">
            <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Search className="h-6 w-6 text-muted-foreground group-focus-within:text-primary transition-colors" />
                </div>
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search tools (JSON formatter, image compressor, CSV to JSON...)"
                    className="w-full pl-12 pr-4 py-4 text-lg bg-background border-2 border-input rounded-2xl shadow-sm focus:outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary transition-all"
                />
            </div>

            {query.trim() !== "" && (
                <div className="absolute top-full mt-2 w-full bg-card border rounded-xl shadow-xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2">
                    {results.length > 0 ? (
                        <ul className="py-2">
                            {results.map((tool) => {
                                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                const LucideIcon = (icons as Record<string, any>)[tool.icon] || icons.Wrench;
                                return (
                                    <li key={tool.id}>
                                        <Link
                                            href={`/tools/${tool.id}`}
                                            className="flex items-center px-4 py-3 hover:bg-muted transition-colors"
                                            onClick={() => setQuery("")}
                                        >
                                            <div className="p-2 bg-primary/10 rounded-md text-primary mr-4">
                                                <LucideIcon className="h-5 w-5" />
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-foreground">{tool.name}</h4>
                                                <p className="text-sm text-muted-foreground line-clamp-1">{tool.description}</p>
                                            </div>
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    ) : (
                        <div className="px-4 py-8 text-center text-muted-foreground">
                            No tools found matching &quot;{query}&quot;
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
