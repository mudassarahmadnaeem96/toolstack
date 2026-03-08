"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { Moon, Sun, Wrench, Search } from "lucide-react";
import { usePathname } from "next/navigation";
import { HeaderSearch } from "./header-search";
import { useState } from "react";

export function Navbar() {
    const { theme, setTheme } = useTheme();
    const pathname = usePathname();
    const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

    const showHeaderSearch = pathname !== "/";

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
                <Link href="/" className="flex items-center space-x-2 shrink-0">
                    <Wrench className="h-6 w-6 text-primary" />
                    <span className="font-bold text-xl tracking-tight text-foreground hidden sm:inline-block">ToolStack</span>
                </Link>

                {/* Desktop Search */}
                {showHeaderSearch && (
                    <div className="hidden md:block flex-1 max-w-lg mx-auto px-4">
                        <HeaderSearch />
                    </div>
                )}

                <div className="flex items-center space-x-2 md:space-x-6 shrink-0 ml-auto">
                    {/* Mobile Search Toggle */}
                    {showHeaderSearch && (
                        <button
                            className="md:hidden p-2 rounded-md hover:bg-muted text-foreground"
                            onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
                        >
                            <Search className="h-5 w-5" />
                        </button>
                    )}

                    <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
                        <Link href="/categories" className="transition-colors hover:text-foreground/80 text-foreground/60">Categories</Link>
                        <Link href="/blog" className="transition-colors hover:text-foreground/80 text-foreground/60">Blog</Link>
                        <Link href="/about" className="transition-colors hover:text-foreground/80 text-foreground/60">About</Link>
                    </nav>
                    <button
                        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                        className="inline-flex items-center justify-center rounded-md w-9 h-9 border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground"
                        aria-label="Toggle dark mode"
                    >
                        <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                        <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                    </button>
                </div>
            </div>

            {/* Mobile Search Expandable Area */}
            {showHeaderSearch && mobileSearchOpen && (
                <div className="md:hidden border-t p-4 bg-background animate-in slide-in-from-top-2">
                    <HeaderSearch />
                </div>
            )}
        </header>
    );
}
