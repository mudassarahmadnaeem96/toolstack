"use client";

import { useStore } from "@/lib/store";
import { Wrench, Folder, FileText } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function AdminDashboard() {
    const { tools, categories } = useStore();
    const [stats, setStats] = useState<any[]>([]);

    useEffect(() => {
        const fetchStats = async () => {
            let totalPosts = 0;
            let published = 0;
            let drafts = 0;

            try {
                const res = await fetch('/api/posts');
                const posts = await res.json();
                totalPosts = posts.length;
                published = posts.filter((p: any) => p.status === 'published').length;
                drafts = posts.filter((p: any) => p.status === 'draft').length;
            } catch (error) {
                console.error("Failed to fetch posts for stats", error);
            }

            setStats([
                {
                    title: "Active Tools",
                    value: tools.length,
                    icon: <Wrench className="h-6 w-6 text-primary" />,
                    link: "/admin/tools"
                },
                {
                    title: "Categories",
                    value: categories.length,
                    icon: <Folder className="h-6 w-6 text-primary" />,
                    link: "/admin/categories"
                },
                {
                    title: "Blog Posts",
                    value: totalPosts,
                    subtext: `${published} Published | ${drafts} Drafts`,
                    icon: <FileText className="h-6 w-6 text-primary" />,
                    link: "/admin/blog"
                }
            ]);
        };
        fetchStats();
    }, [tools.length, categories.length]);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
                <p className="text-muted-foreground">Manage your ToolStack instance.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat, i) => (
                    <Link
                        key={i}
                        href={stat.link}
                        className="flex flex-col p-6 bg-card border rounded-xl shadow-sm hover:shadow-md transition-shadow group"
                    >
                        <div className="flex items-center justify-between space-x-4 mb-4">
                            <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                {stat.icon}
                            </div>
                            <span className="text-3xl font-bold">{stat.value}</span>
                        </div>
                        <h3 className="font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                            {stat.title}
                        </h3>
                        {stat.subtext && (
                            <p className="text-xs text-muted-foreground mt-2 border-t pt-2">{stat.subtext}</p>
                        )}
                    </Link>
                ))}
            </div>

            <div className="p-6 bg-card border rounded-xl space-y-4">
                <h2 className="text-xl font-bold">Quick Actions</h2>
                <div className="flex flex-wrap gap-4">
                    <Link href="/admin/tools/new" className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2">
                        Add New Tool
                    </Link>
                    <Link href="/admin/blog/new" className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-secondary text-secondary-foreground hover:bg-secondary/80 h-10 px-4 py-2">
                        Write Blog Post
                    </Link>
                    <Link href="/admin/data" className="inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2">
                        Export Data Backup
                    </Link>
                </div>
            </div>
        </div>
    );
}
