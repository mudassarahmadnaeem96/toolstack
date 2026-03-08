"use client";

import { useState, useEffect } from "react";
import type { ToolInfo } from "@/lib/store";
import { Copy, Trash2, Download } from "lucide-react";

export default function OnlineNotepad({ toolInfo }: { toolInfo: ToolInfo }) {
    const [content, setContent] = useState("");
    const [wordCount, setWordCount] = useState(0);
    const [charCount, setCharCount] = useState(0);

    // Load from local storage on mount
    useEffect(() => {
        const saved = localStorage.getItem('toolstack_notepad_data');
        if (saved) {
            setContent(saved);
        }
    }, []);

    // Save strictly to local storage
    useEffect(() => {
        const words = content.trim() ? content.trim().split(/\s+/).length : 0;
        setWordCount(words);
        setCharCount(content.length);

        localStorage.setItem('toolstack_notepad_data', content);
    }, [content]);

    const handleCopy = () => {
        navigator.clipboard.writeText(content);
        alert("Copied to clipboard!");
    };

    const handleDownload = () => {
        const element = document.createElement("a");
        const file = new Blob([content], { type: 'text/plain' });
        element.href = URL.createObjectURL(file);
        element.download = "notepad-export.txt";
        document.body.appendChild(element); // Required for this to work in FireFox
        element.click();
    };

    return (
        <div className="space-y-4 max-w-5xl mx-auto">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 bg-card border rounded-t-xl gap-4">
                <div className="flex gap-4 text-sm font-medium text-muted-foreground mr-auto">
                    <span className="bg-muted px-3 py-1 rounded-md">{wordCount} words</span>
                    <span className="bg-muted px-3 py-1 rounded-md">{charCount} characters</span>
                </div>

                <div className="flex gap-2">
                    <button
                        onClick={handleCopy}
                        className="flex items-center gap-2 px-3 py-1.5 bg-secondary text-secondary-foreground hover:bg-secondary/80 rounded-md text-sm font-medium transition-colors"
                        title="Copy to clipboard"
                    >
                        <Copy className="w-4 h-4" /> Copy
                    </button>
                    <button
                        onClick={handleDownload}
                        className="flex items-center gap-2 px-3 py-1.5 bg-secondary text-secondary-foreground hover:bg-secondary/80 rounded-md text-sm font-medium transition-colors"
                        title="Download as .txt"
                    >
                        <Download className="w-4 h-4" /> Save .txt
                    </button>
                    <button
                        onClick={() => {
                            if (confirm("Are you sure you want to clear your notes?")) setContent("");
                        }}
                        className="flex items-center gap-2 px-3 py-1.5 text-red-500 hover:bg-red-500/10 rounded-md text-sm font-medium transition-colors ml-2"
                        title="Clear all"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                </div>
            </div>

            <textarea
                value={content}
                onChange={e => setContent(e.target.value)}
                placeholder="Start typing your notes here... Changes are automatically saved to your browser so you won't lose them."
                className="w-full min-h-[600px] p-6 bg-background border-x border-b rounded-b-xl focus-visible:outline-none focus:ring-2 ring-primary resize-y font-sans text-base leading-relaxed"
                spellCheck="false"
            />
        </div>
    );
}
