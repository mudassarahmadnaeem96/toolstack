"use client";

import { useState } from "react";
import { ToolWorkspace } from "@/components/tool-workspace";
import type { ToolInfo } from "@/lib/store";

export default function RemoveDuplicateLines({ toolInfo }: { toolInfo: ToolInfo }) {
    const [input, setInput] = useState("");
    const [output, setOutput] = useState("");
    const [stats, setStats] = useState({ original: 0, removed: 0 });

    const processDuplicates = (text: string) => {
        setInput(text);
        if (!text) {
            setOutput("");
            setStats({ original: 0, removed: 0 });
            return;
        }

        const lines = text.split('\n');
        const originalCount = lines.length;

        // Use Set to efficiently remove duplicates while preserving first-occurrence order
        const uniqueLines = Array.from(new Set(lines));

        setOutput(uniqueLines.join('\n'));
        setStats({ original: originalCount, removed: originalCount - uniqueLines.length });
    };

    return (
        <div className="space-y-6">
            <div className="p-4 bg-primary/10 border border-primary/20 text-primary rounded-xl flex items-center justify-between">
                <div>
                    <h3 className="font-semibold">Operation Results</h3>
                    <p className="text-sm opacity-90 mt-1">
                        Removed <strong>{stats.removed}</strong> duplicate {stats.removed === 1 ? 'line' : 'lines'} out of {stats.original} total.
                    </p>
                </div>
            </div>

            <ToolWorkspace
                inputName="Text with Duplicates"
                outputName="Cleaned Text"
                inputText={input}
                outputText={output}
                onInputChange={processDuplicates}
                onOutputChange={() => { }}
                inputLanguage="text"
                outputLanguage="text"
                actions={[]}
            />
        </div>
    );
}
