"use client";

import { useState } from "react";
import { useStore, ToolInfo } from "@/lib/store";
import { useRouter } from "next/navigation";
import { Save, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NewTool() {
    const router = useRouter();
    const { addTool, categories } = useStore();

    const [name, setName] = useState("");
    const [categoryId, setCategoryId] = useState(categories[0]?.id || "");
    const [description, setDescription] = useState("");
    const [icon, setIcon] = useState("Wrench"); // Default lucide icon name

    const handleSave = () => {
        if (!name.trim() || !categoryId || !description.trim() || !icon.trim()) return;

        const newTool: ToolInfo = {
            id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
            name,
            categoryId,
            description,
            icon
        };

        addTool(newTool);
        router.push("/admin/tools");
    };

    return (
        <div className="space-y-6 max-w-2xl mx-auto">
            <div className="flex items-center justify-between">
                <div className="space-y-1">
                    <Link href="/admin/tools" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground mb-4 transition-colors">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Tools List
                    </Link>
                    <h1 className="text-3xl font-bold tracking-tight">Register New Tool</h1>
                </div>
                <button
                    onClick={handleSave}
                    className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-6 py-2"
                >
                    <Save className="mr-2 h-4 w-4" />
                    Save Tool
                </button>
            </div>

            <div className="p-6 bg-card border rounded-xl space-y-6">
                <div className="space-y-2">
                    <label className="text-sm font-medium leading-none">Tool details required for display</label>
                </div>

                <div className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium leading-none">Tool Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. JSON Formatter"
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium leading-none">Category</label>
                        <select
                            value={categoryId}
                            onChange={(e) => setCategoryId(e.target.value)}
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        >
                            {categories.map((c) => (
                                <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium leading-none">Description & SEO Meta</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="A short description of what this tool does..."
                            className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium leading-none">Lucide Icon Name</label>
                        <input
                            type="text"
                            value={icon}
                            onChange={(e) => setIcon(e.target.value)}
                            placeholder="e.g. Wrench, Braces, Code, Image"
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground"
                        />
                        <p className="text-xs text-muted-foreground mt-1">
                            Must be a valid React Lucide Icon component name.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
