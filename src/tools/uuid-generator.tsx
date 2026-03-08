"use client";

import { useState, useEffect } from "react";
import { ToolWorkspace } from "@/components/tool-workspace";
import type { ToolInfo } from "@/lib/store";
import { Copy, RefreshCw, Trash2 } from "lucide-react";

function generateUUID() {
    // Basic UUID v4 generator since we can't use node 'crypto' directly in browser easily without polyfills
    // This is a standard fallback
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

export default function UuidGenerator({ toolInfo }: { toolInfo: ToolInfo }) {
    const [count, setCount] = useState(1);
    const [output, setOutput] = useState("");

    const handleGenerate = () => {
        const uuids = Array.from({ length: Math.max(1, Math.min(100, count)) }, () => generateUUID());
        setOutput(uuids.join('\n'));
    };

    // Generate one immediately on mount
    useEffect(() => {
        handleGenerate();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div className="space-y-6">
            <div className="p-4 bg-card border rounded-xl flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="flex items-center gap-4">
                    <label className="text-sm font-medium whitespace-nowrap">Number of UUIDs:</label>
                    <input
                        type="number"
                        min="1"
                        max="100"
                        value={count}
                        onChange={(e) => setCount(parseInt(e.target.value) || 1)}
                        className="w-24 bg-background border px-3 py-2 rounded-md focus-visible:outline-none focus-visible:ring-2 ring-ring"
                    />
                </div>
                <button
                    onClick={handleGenerate}
                    className="flex items-center gap-2 px-6 py-2 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors"
                >
                    <RefreshCw className="h-4 w-4" /> Generate UUIDs
                </button>
            </div>

            <ToolWorkspace
                inputName="None"
                outputName="Generated UUIDs (v4)"
                inputText={""}
                outputText={output}
                onInputChange={() => { }}
                onOutputChange={() => { }}
                inputLanguage="text"
                outputLanguage="text"
                hideInput={true}
                actions={[
                    {
                        onClick: handleGenerate,
                        icon: "RefreshCw",
                        label: "Regenerate"
                    }
                ]}
            />
        </div>
    );
}
