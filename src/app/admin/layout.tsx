"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, Wrench, FileText, Folder, Settings, Download, LogOut, Palette } from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isChecking, setIsChecking] = useState(true);
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        const token = sessionStorage.getItem("admin_token");
        if (token === process.env.NEXT_PUBLIC_ADMIN_PASSWORD) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setIsAuthenticated(true);
        } else if (pathname !== "/admin/login") {
            router.push("/admin/login");
        }
        setIsChecking(false);
    }, [pathname, router]);

    if (isChecking) {
        return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    }

    if (!isAuthenticated && pathname === "/admin/login") {
        return <>{children}</>;
    }

    if (!isAuthenticated) return null;

    return (
        <div className="flex min-h-screen bg-muted/20">
            <aside className="w-64 border-r bg-card flex flex-col hidden md:flex min-h-full">
                <div className="p-6">
                    <h2 className="text-xl font-bold tracking-tight">Admin Panel</h2>
                </div>
                <nav className="flex-1 px-4 space-y-2">
                    <AdminNavLink href="/admin" icon={<LayoutDashboard className="w-4 h-4 mr-2" />} label="Dashboard" active={pathname === "/admin"} />
                    <AdminNavLink href="/admin/tools" icon={<Wrench className="w-4 h-4 mr-2" />} label="Manage Tools" active={pathname.startsWith("/admin/tools")} />
                    <AdminNavLink href="/admin/blog" icon={<FileText className="w-4 h-4 mr-2" />} label="Manage Blog" active={pathname.startsWith("/admin/blog")} />
                    <AdminNavLink href="/admin/categories" icon={<Folder className="w-4 h-4 mr-2" />} label="Categories" active={pathname.startsWith("/admin/categories")} />
                    <AdminNavLink href="/admin/theme-manager" icon={<Palette className="w-4 h-4 mr-2" />} label="Theme Manager" active={pathname.startsWith("/admin/theme-manager")} />
                    <AdminNavLink href="/admin/settings" icon={<Settings className="w-4 h-4 mr-2" />} label="SEO Settings" active={pathname.startsWith("/admin/settings")} />
                    <AdminNavLink href="/admin/data" icon={<Download className="w-4 h-4 mr-2" />} label="Import / Export" active={pathname.startsWith("/admin/data")} />
                </nav>
                <div className="p-4 border-t">
                    <button
                        onClick={() => {
                            sessionStorage.removeItem("admin_token");
                            router.push("/admin/login");
                        }}
                        className="flex items-center w-full px-4 py-2 text-sm font-medium text-destructive hover:bg-destructive/10 rounded-md transition-colors"
                    >
                        <LogOut className="w-4 h-4 mr-2" />
                        Logout
                    </button>
                </div>
            </aside>

            <main className="flex-1 p-6 md:p-8 overflow-y-auto">
                {children}
            </main>
        </div>
    );
}

function AdminNavLink({ href, icon, label, active }: { href: string; icon: React.ReactNode; label: string; active: boolean }) {
    return (
        <Link
            href={href}
            className={`flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors ${active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                }`}
        >
            {icon}
            {label}
        </Link>
    );
}
