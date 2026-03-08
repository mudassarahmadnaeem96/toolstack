"use client";

import { useState, useEffect } from "react";
import { Save, Link, Type, Image as ImageIcon, Twitter } from "lucide-react";

export default function SeoSettingsManager() {
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        ogImage: "",
        twitterCard: "summary_large_image",
        canonicalBase: ""
    });
    const [isSaving, setIsSaving] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchSeo = async () => {
            try {
                const res = await fetch("/api/seo");
                if (res.ok) {
                    const data = await res.json();
                    setFormData({
                        title: data.title || "",
                        description: data.description || "",
                        ogImage: data.ogImage || "",
                        twitterCard: data.twitterCard || "summary_large_image",
                        canonicalBase: data.canonicalBase || ""
                    });
                }
            } catch (e) {
                console.error("Failed to fetch SEO settings", e);
            } finally {
                setIsLoading(false);
            }
        };
        fetchSeo();
    }, []);

    const handleSave = async () => {
        setIsSaving(true);
        try {
            const res = await fetch("/api/seo", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                alert("SEO Settings updated successfully! Refresh the page to see changes apply globally.");
            } else {
                alert("Failed to save settings");
            }
        } catch (e) {
            alert("An error occurred while saving.");
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) return <div className="p-8 text-center text-muted-foreground">Loading SEO mapping...</div>;

    return (
        <div className="space-y-8 max-w-4xl mx-auto pb-24">
            <div className="flex items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">SEO Settings</h1>
                    <p className="text-muted-foreground">Manage global fallback metadata and OpenGraph rules for your site.</p>
                </div>
                <button
                    onClick={handleSave}
                    disabled={isSaving}
                    className="flex flex-shrink-0 items-center justify-center gap-2 px-6 py-2 bg-primary text-primary-foreground font-medium rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50"
                >
                    <Save className="h-4 w-4" />
                    {isSaving ? "Saving..." : "Save Configuration"}
                </button>
            </div>

            <div className="bg-card border rounded-xl p-8 space-y-8 shadow-sm">

                {/* Search Engine Essentials */}
                <div className="space-y-6">
                    <h3 className="font-semibold text-lg border-b pb-2 flex items-center gap-2">
                        <Type className="w-5 h-5 text-primary" /> Search Engine Essentials
                    </h3>
                    <div className="grid grid-cols-1 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Default Meta Title</label>
                            <input
                                type="text"
                                value={formData.title}
                                onChange={e => setFormData({ ...formData, title: e.target.value })}
                                placeholder="E.g. ToolStack – Privacy-First Developer Tools"
                                className="w-full bg-background border px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                            />
                            <p className="text-xs text-muted-foreground">This title is used if a specific page (like a blog post) does not define its own.</p>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Default Meta Description</label>
                            <textarea
                                value={formData.description}
                                onChange={e => setFormData({ ...formData, description: e.target.value })}
                                placeholder="Write a compelling description for search engine results..."
                                className="w-full bg-background border px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-primary h-24 resize-none"
                            />
                        </div>
                    </div>
                </div>

                {/* OpenGraph & Social Rules */}
                <div className="space-y-6 pt-4">
                    <h3 className="font-semibold text-lg border-b pb-2 flex items-center gap-2">
                        <ImageIcon className="w-5 h-5 text-primary" /> Social Media & OpenGraph
                    </h3>
                    <div className="grid grid-cols-1 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Global OpenGraph Image URL</label>
                            <input
                                type="text"
                                value={formData.ogImage}
                                onChange={e => setFormData({ ...formData, ogImage: e.target.value })}
                                placeholder="https://yourdomain.com/og-image.webp"
                                className="w-full bg-background border px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                            />
                            {formData.ogImage && (
                                <img src={formData.ogImage} alt="OG Preview" className="mt-4 h-32 w-auto object-cover rounded-md border shadow-sm" />
                            )}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium flex items-center gap-2">
                                <Twitter className="w-4 h-4 text-blue-400" /> Twitter Card Style
                            </label>
                            <select
                                value={formData.twitterCard}
                                onChange={e => setFormData({ ...formData, twitterCard: e.target.value })}
                                className="w-full bg-background border px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-primary appearance-none"
                            >
                                <option value="summary">Summary (Small Image)</option>
                                <option value="summary_large_image">Summary Large Image (Recommended)</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Technical Routing */}
                <div className="space-y-6 pt-4">
                    <h3 className="font-semibold text-lg border-b pb-2 flex items-center gap-2">
                        <Link className="w-5 h-5 text-primary" /> Technical SEO
                    </h3>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Canonical Site Base URL</label>
                        <input
                            type="url"
                            value={formData.canonicalBase}
                            onChange={e => setFormData({ ...formData, canonicalBase: e.target.value })}
                            placeholder="https://yourdomain.com"
                            className="w-full bg-background border px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-primary font-mono text-sm"
                        />
                        <p className="text-xs text-muted-foreground">Used strictly as a prefix for generating canonical links preventing duplicate content penalties.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
