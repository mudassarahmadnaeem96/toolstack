"use client";

import { useState, useMemo } from "react";
import { ToolWorkspace } from "@/components/tool-workspace";
import { Copy, Trash2 } from "lucide-react";
import type { ToolInfo } from "@/lib/store";

export default function WordCounter({ toolInfo }: { toolInfo: ToolInfo }) {
    const [text, setText] = useState("");

    const stats = useMemo(() => {
        const chars = text.length;
        const charsNoSpaces = text.replace(/\s/g, "").length;
        const words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
        const lines = text === "" ? 0 : text.split(/\r\n|\r|\n/).length;

        return { chars, charsNoSpaces, words, lines };
    }, [text]);

    const handleCopy = () => {
        if (text) navigator.clipboard.writeText(text);
    };

    const handleClear = () => {
        setText("");
    };

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {[
                    { label: "Words", value: stats.words },
                    { label: "Characters", value: stats.chars },
                    { label: "Characters (no spaces)", value: stats.charsNoSpaces },
                    { label: "Lines", value: stats.lines },
                ].map((stat, i) => (
                    <div key={i} className="p-6 bg-card border rounded-xl text-center shadow-sm">
                        <div className="text-3xl font-bold text-primary mb-1">{stat.value}</div>
                        <div className="text-sm font-medium text-muted-foreground">{stat.label}</div>
                    </div>
                ))}
            </div>

            <ToolWorkspace
                title={toolInfo.name}
                description={toolInfo.description}
                actions={[
                    { label: "Copy Text", icon: <Copy />, onClick: handleCopy, variant: "secondary" },
                    { label: "Clear", icon: <Trash2 />, onClick: handleClear, variant: "destructive" },
                ]}
                inputPanel={
                    <textarea
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Type or paste your text here to count words, characters, and lines..."
                        className="w-full h-full min-h-[400px] p-4 bg-background border-none focus:outline-none focus:ring-0 resize-none"
                    />
                }
            />
        </div>
    );
}
