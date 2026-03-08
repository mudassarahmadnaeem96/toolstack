"use client";

import { useState } from "react";
import { ToolWorkspace } from "@/components/tool-workspace";
import type { ToolInfo } from "@/lib/store";

export default function SortLines({ toolInfo }: { toolInfo: ToolInfo }) {
    const [input, setInput] = useState("");
    const [output, setOutput] = useState("");
    const [direction, setDirection] = useState<"asc" | "desc">("asc");
    const [caseSensitive, setCaseSensitive] = useState(false);

    const sortText = (text: string, dir: "asc" | "desc", isCaseSensitive: boolean) => {
        setInput(text);
        if (!text) {
            setOutput("");
            return;
        }

        const lines = text.split('\n');

        lines.sort((a, b) => {
            const valA = isCaseSensitive ? a : a.toLowerCase();
            const valB = isCaseSensitive ? b : b.toLowerCase();

            if (valA < valB) return dir === "asc" ? -1 : 1;
            if (valA > valB) return dir === "asc" ? 1 : -1;
            return 0;
        });

        setOutput(lines.join('\n'));
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap gap-4 p-4 bg-card border rounded-xl items-center">
                <div className="flex gap-2 p-1 bg-muted rounded-lg w-fit">
                    <button
                        onClick={() => { setDirection("asc"); sortText(input, "asc", caseSensitive); }}
                        className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${direction === 'asc' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:bg-background/50'}`}
                    >
                        Ascending (A-Z)
                    </button>
                    <button
                        onClick={() => { setDirection("desc"); sortText(input, "desc", caseSensitive); }}
                        className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${direction === 'desc' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:bg-background/50'}`}
                    >
                        Descending (Z-A)
                    </button>
                </div>

                <label className="flex items-center gap-2 text-sm font-medium cursor-pointer ml-auto">
                    <input
                        type="checkbox"
                        checked={caseSensitive}
                        onChange={(e) => {
                            setCaseSensitive(e.target.checked);
                            sortText(input, direction, e.target.checked);
                        }}
                        className="rounded border-input text-primary focus:ring-primary h-4 w-4"
                    />
                    Case Sensitive Sorting
                </label>
            </div>

            <ToolWorkspace
                inputName="Unsorted Lines"
                outputName="Sorted Lines"
                inputText={input}
                outputText={output}
                onInputChange={(val) => sortText(val, direction, caseSensitive)}
                onOutputChange={() => { }}
                inputLanguage="text"
                outputLanguage="text"
                actions={[]}
            />
        </div>
    );
}
