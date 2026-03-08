"use client";

import { useState, useRef, useEffect } from "react";
import { Search } from "lucide-react";
import { useStore } from "@/lib/store";
import Link from "next/link";
import * as icons from "lucide-react";
import { usePathname } from "next/navigation";

export function HeaderSearch() {
    const [query, setQuery] = useState("");
    const [isOpen, setIsOpen] = useState(false);
    const { tools } = useStore();
    const containerRef = useRef<HTMLDivElement>(null);
    const pathname = usePathname();

    // Close dropdown on outside click
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Close dropdown on navigation
    useEffect(() => {
        setIsOpen(false);
        setQuery("");
    }, [pathname]);

    const results =
        query.trim() === ""
            ? []
            : tools.filter(
                (t) =>
                    t.name.toLowerCase().includes(query.toLowerCase()) ||
                    t.description.toLowerCase().includes(query.toLowerCase())
            ).slice(0, 8); // Limit to top 8 results

    return (
        <div ref={containerRef} className="relative w-full">
            <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                </div>
                <input
                    type="text"
                    value={query}
                    onChange={(e) => {
                        setQuery(e.target.value);
                        setIsOpen(true);
                    }}
                    onFocus={() => setIsOpen(true)}
                    placeholder="Search tools..."
                    className="w-full pl-9 pr-4 py-2 text-sm bg-muted/50 border border-transparent rounded-full focus:bg-background focus:border-input focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium placeholder:text-muted-foreground/70"
                />
            </div>

            {isOpen && query.trim() !== "" && (
                <div className="absolute top-full mt-2 w-full min-w-[300px] right-0 sm:left-0 sm:right-auto bg-card border rounded-xl shadow-xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2">
                    {results.length > 0 ? (
                        <ul className="py-2 max-h-[60vh] overflow-y-auto">
                            {results.map((tool) => {
                                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                const LucideIcon = (icons as Record<string, any>)[tool.icon] || icons.Wrench;
                                return (
                                    <li key={tool.id}>
                                        <Link
                                            href={`/tools/${tool.id}`}
                                            className="flex items-center px-4 py-2.5 hover:bg-muted transition-colors"
                                            onClick={() => {
                                                setIsOpen(false);
                                                setQuery("");
                                            }}
                                        >
                                            <div className="p-1.5 bg-primary/10 rounded-md text-primary mr-3 shrink-0">
                                                <LucideIcon className="h-4 w-4" />
                                            </div>
                                            <div className="overflow-hidden">
                                                <h4 className="font-semibold text-sm text-foreground truncate">{tool.name}</h4>
                                                <p className="text-xs text-muted-foreground truncate">{tool.description}</p>
                                            </div>
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    ) : (
                        <div className="px-4 py-6 text-center text-sm text-muted-foreground">
                            No tools found matching &quot;{query}&quot;
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
