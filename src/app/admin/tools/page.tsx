"use client";

import { useStore } from "@/lib/store";
import { Plus, Edit, Trash2 } from "lucide-react";
import Link from "next/link";
import * as icons from "lucide-react";

export default function AdminToolsList() {
    const { tools, deleteTool } = useStore();

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Manage Tools</h1>
                    <p className="text-muted-foreground">Register new tools or edit existing ones.</p>
                </div>
                <Link
                    href="/admin/tools/new"
                    className="inline-flex items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
                >
                    <Plus className="mr-2 h-4 w-4" />
                    Add Tool
                </Link>
            </div>

            <div className="bg-card border rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs uppercase bg-muted/50 text-muted-foreground border-b border-border">
                            <tr>
                                <th className="px-6 py-4 font-medium">Tool Name</th>
                                <th className="px-6 py-4 font-medium">Category</th>
                                <th className="px-6 py-4 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {tools.length > 0 ? (
                                tools.map((tool) => (
                                    <tr key={tool.id} className="hover:bg-muted/30 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center">
                                                <div className="p-1.5 bg-primary/10 rounded mr-3 text-primary">
                                                    {(() => {
                                                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                                        const Icon = (icons as Record<string, any>)[tool.icon] || icons.Wrench;
                                                        return <Icon className="h-4 w-4" />;
                                                    })()}
                                                </div>
                                                <div className="font-medium text-foreground">{tool.name}</div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-muted-foreground">
                                            {tool.categoryId}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex justify-end gap-2">
                                                {/* Currently we mock edit, full edit would be to /admin/tools/[id] */}
                                                <button className="p-2 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-md transition-colors">
                                                    <Edit className="h-4 w-4" />
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        if (confirm('Are you sure you want to delete this tool?')) {
                                                            deleteTool(tool.id);
                                                        }
                                                    }}
                                                    className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-md transition-colors"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={3} className="px-6 py-12 text-center text-muted-foreground">
                                        No tools found. Start by adding one.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
