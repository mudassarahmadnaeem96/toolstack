"use client";

import { useState, useEffect } from "react";
import { FolderPlus, Pencil, Trash2, Folder } from "lucide-react";

interface Category {
    id: string;
    name: string;
    slug: string;
    description: string;
}

export default function CategoriesManager() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [isEditing, setIsEditing] = useState<Category | null>(null);
    const [formData, setFormData] = useState({ name: "", slug: "", description: "" });
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        setIsLoading(true);
        try {
            const res = await fetch("/api/categories");
            if (res.ok) {
                const data = await res.json();
                setCategories(data);
            }
        } catch (e) {
            console.error("Failed to fetch categories", e);
        } finally {
            setIsLoading(false);
        }
    };

    const handleGenerateSlug = (name: string) => {
        const generated = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
        setFormData(prev => ({ ...prev, name, slug: generated }));
    };

    const handleSave = async () => {
        if (!formData.name.trim() || !formData.slug.trim()) {
            alert("Name and Slug are required.");
            return;
        }

        const isUpdate = !!isEditing;
        const method = isUpdate ? "PUT" : "POST";
        const url = isUpdate ? `/api/categories/${isEditing.id}` : "/api/categories";

        try {
            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                setFormData({ name: "", slug: "", description: "" });
                setIsEditing(null);
                fetchCategories();
            } else {
                alert("Failed to save category");
            }
        } catch (e) {
            alert("An error occurred");
        }
    };

    const handleEdit = (cat: Category) => {
        setIsEditing(cat);
        setFormData({ name: cat.name, slug: cat.slug, description: cat.description || "" });
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this category?")) return;

        try {
            const res = await fetch(`/api/categories/${id}`, { method: "DELETE" });
            if (res.ok) fetchCategories();
        } catch (e) {
            alert("Failed to delete category");
        }
    };

    const handleCancel = () => {
        setIsEditing(null);
        setFormData({ name: "", slug: "", description: "" });
    };

    if (isLoading) return <div className="p-8 text-center text-muted-foreground">Loading categories...</div>;

    return (
        <div className="space-y-8 max-w-6xl mx-auto">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Blog Categories</h1>
                <p className="text-muted-foreground">Organize your blog posts into logical topics.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                <div className="md:col-span-1 bg-card border rounded-xl p-6 shadow-sm space-y-4">
                    <h3 className="font-semibold">{isEditing ? "Edit Category" : "Create Category"}</h3>
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Name</label>
                            <input
                                type="text"
                                value={formData.name}
                                onChange={e => {
                                    if (!isEditing && (!formData.slug || formData.slug === formData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''))) {
                                        handleGenerateSlug(e.target.value);
                                    } else {
                                        setFormData({ ...formData, name: e.target.value });
                                    }
                                }}
                                className="w-full bg-background border px-3 py-2 text-sm rounded-md focus:outline-none focus:ring-1 focus:ring-primary"
                                placeholder="e.g. Technology"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Slug</label>
                            <input
                                type="text"
                                value={formData.slug}
                                onChange={e => setFormData({ ...formData, slug: e.target.value })}
                                className="w-full bg-background border px-3 py-2 text-sm rounded-md focus:outline-none focus:ring-1 focus:ring-primary"
                                placeholder="e.g. technology"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Description</label>
                            <textarea
                                value={formData.description}
                                onChange={e => setFormData({ ...formData, description: e.target.value })}
                                className="w-full bg-background border px-3 py-2 text-sm rounded-md focus:outline-none focus:ring-1 focus:ring-primary h-24 resize-none"
                                placeholder="Write a short description..."
                            />
                        </div>

                        <div className="flex items-center gap-2 pt-2">
                            <button
                                onClick={handleSave}
                                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground font-medium rounded-md hover:bg-primary/90 transition-colors text-sm"
                            >
                                <FolderPlus className="w-4 h-4" />
                                {isEditing ? "Update" : "Create"}
                            </button>
                            {isEditing && (
                                <button
                                    onClick={handleCancel}
                                    className="flex px-4 py-2 border bg-background text-foreground font-medium rounded-md hover:bg-muted transition-colors text-sm"
                                >
                                    Cancel
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                <div className="md:col-span-2 bg-card border rounded-xl shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left whitespace-nowrap">
                            <thead className="text-xs text-muted-foreground bg-muted/50 uppercase border-b">
                                <tr>
                                    <th className="px-6 py-4 font-medium">Category Name</th>
                                    <th className="px-6 py-4 font-medium">Slug</th>
                                    <th className="px-6 py-4 font-medium text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {categories.length === 0 ? (
                                    <tr>
                                        <td colSpan={3} className="px-6 py-8 text-center text-muted-foreground">
                                            <div className="flex flex-col items-center justify-center space-y-2">
                                                <Folder className="w-8 h-8 text-muted-foreground/50" />
                                                <p>No categories found.</p>
                                            </div>
                                        </td>
                                    </tr>
                                ) : (
                                    categories.map(cat => (
                                        <tr key={cat.id} className="hover:bg-muted/30 transition-colors">
                                            <td className="px-6 py-4 font-medium">
                                                <div className="flex flex-col">
                                                    <span>{cat.name}</span>
                                                    {cat.description && <span className="text-xs text-muted-foreground truncate max-w-[200px] mt-0.5">{cat.description}</span>}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-muted-foreground">/{cat.slug}</td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <button onClick={() => handleEdit(cat)} className="p-2 hover:bg-muted rounded-md text-foreground transition-colors">
                                                        <Pencil className="w-4 h-4" />
                                                    </button>
                                                    <button onClick={() => handleDelete(cat.id)} className="p-2 hover:bg-destructive/10 rounded-md text-destructive transition-colors">
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
