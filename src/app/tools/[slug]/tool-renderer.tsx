"use client";

import { useStore } from "@/lib/store";
import { notFound } from "next/navigation";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { ToolInfo } from "@/lib/store";

function NotImpl() { return <div>Tool not implemented yet.</div>; }

// Map slugs to dynamic imports of tool components
const toolComponents: Record<string, React.ComponentType<{ toolInfo: ToolInfo }>> = {
    // Developer Tools
    "json-formatter": dynamic(() => import("@/tools/json-formatter").catch(() => NotImpl)),
    "base64-encode-decode": dynamic(() => import("@/tools/base64-encode-decode").catch(() => NotImpl)),
    "json-validator": dynamic(() => import("@/tools/json-validator").catch(() => NotImpl)),
    "url-encode-decode": dynamic(() => import("@/tools/url-encode-decode").catch(() => NotImpl)),
    "regex-tester": dynamic(() => import("@/tools/regex-tester").catch(() => NotImpl)),
    "uuid-generator": dynamic(() => import("@/tools/uuid-generator").catch(() => NotImpl)),
    "timestamp-converter": dynamic(() => import("@/tools/timestamp-converter").catch(() => NotImpl)),
    "hash-generator": dynamic(() => import("@/tools/hash-generator").catch(() => NotImpl)),

    // Text Tools
    "word-counter": dynamic(() => import("@/tools/word-counter").catch(() => NotImpl)),
    "case-converter": dynamic(() => import("@/tools/case-converter").catch(() => NotImpl)),
    "remove-duplicate-lines": dynamic(() => import("@/tools/remove-duplicate-lines").catch(() => NotImpl)),
    "sort-lines": dynamic(() => import("@/tools/sort-lines").catch(() => NotImpl)),
    "lorem-ipsum-generator": dynamic(() => import("@/tools/lorem-ipsum-generator").catch(() => NotImpl)),
    "slug-generator": dynamic(() => import("@/tools/slug-generator").catch(() => NotImpl)),
    "text-diff-checker": dynamic(() => import("@/tools/text-diff-checker").catch(() => NotImpl)),

    // Image Tools
    "image-resizer": dynamic(() => import("@/tools/image-resizer").catch(() => NotImpl)),
    "image-compressor": dynamic(() => import("@/tools/image-compressor").catch(() => NotImpl)),
    "image-cropper": dynamic(() => import("@/tools/image-cropper").catch(() => NotImpl)),
    "image-converter": dynamic(() => import("@/tools/image-converter").catch(() => NotImpl)),
    "rotate-flip-image": dynamic(() => import("@/tools/rotate-flip-image").catch(() => NotImpl)),
    "color-palette-extractor": dynamic(() => import("@/tools/color-palette-extractor").catch(() => NotImpl)),

    // PDF Tools
    "merge-pdf": dynamic(() => import("@/tools/merge-pdf").catch(() => NotImpl)),
    "split-pdf": dynamic(() => import("@/tools/split-pdf").catch(() => NotImpl)),
    "extract-pdf-pages": dynamic(() => import("@/tools/extract-pdf-pages").catch(() => NotImpl)),
    "images-to-pdf": dynamic(() => import("@/tools/images-to-pdf").catch(() => NotImpl)),
    "pdf-to-images": dynamic(() => import("@/tools/pdf-to-images").catch(() => NotImpl)),

    // Data Tools
    "csv-viewer": dynamic(() => import("@/tools/csv-viewer").catch(() => NotImpl)),
    "csv-to-json": dynamic(() => import("@/tools/csv-to-json").catch(() => NotImpl)),
    "json-to-csv": dynamic(() => import("@/tools/json-to-csv").catch(() => NotImpl)),
    "table-viewer": dynamic(() => import("@/tools/table-viewer").catch(() => NotImpl)),
    "chart-generator": dynamic(() => import("@/tools/chart-generator").catch(() => NotImpl)),

    // Security Tools
    "password-generator": dynamic(() => import("@/tools/password-generator").catch(() => NotImpl)),
    "password-strength-checker": dynamic(() => import("@/tools/password-strength-checker").catch(() => NotImpl)),
    "qr-code-generator": dynamic(() => import("@/tools/qr-code-generator").catch(() => NotImpl)),
    "text-encrypt-decrypt": dynamic(() => import("@/tools/text-encrypt-decrypt").catch(() => NotImpl)),

    // Productivity Tools
    "pomodoro-timer": dynamic(() => import("@/tools/pomodoro-timer").catch(() => NotImpl)),
    "online-notepad": dynamic(() => import("@/tools/online-notepad").catch(() => NotImpl)),
    "to-do-list": dynamic(() => import("@/tools/todo-list").catch(() => NotImpl)),
    "countdown-timer": dynamic(() => import("@/tools/countdown-timer").catch(() => NotImpl)),
    "stopwatch": dynamic(() => import("@/tools/stopwatch").catch(() => NotImpl)),
};

export default function ToolRenderer({ slug }: { slug: string }) {
    const { tools } = useStore();
    const toolInfo = tools.find((t) => t.id === slug);

    if (!toolInfo) {
        notFound();
    }

    const ToolRendererComponent = toolComponents[slug];

    return (
        <div className="container mx-auto px-4 py-8 md:py-16 space-y-8">
            <Link href="/categories" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground mb-4 transition-colors">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to Categories
            </Link>

            {ToolRendererComponent ? (
                <ToolRendererComponent toolInfo={toolInfo} />
            ) : (
                <div className="py-24 text-center border rounded-xl bg-card border-dashed">
                    <h2 className="text-2xl font-bold mb-2">{toolInfo.name}</h2>
                    <p className="text-lg text-muted-foreground">This tool is currently under construction and will be available soon.</p>
                </div>
            )}

            {/* Basic SEO Content Section below every tool */}
            <section className="mt-16 pt-16 border-t space-y-6 max-w-4xl mx-auto">
                <h2 className="text-2xl font-bold">About {toolInfo.name}</h2>
                <p className="text-muted-foreground leading-relaxed">
                    {toolInfo.description}
                    All processing is performed locally in your browser to guarantee privacy and security.
                    We don&apos;t send your data to any external servers. This makes the tool exceptionally fast and fully offline-capable once loaded.
                </p>
            </section>
        </div>
    );
}
