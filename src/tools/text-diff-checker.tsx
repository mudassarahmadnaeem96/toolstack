"use client";

import { useState } from "react";
import type { ToolInfo } from "@/lib/store";

export default function TextDiffChecker({ toolInfo }: { toolInfo: ToolInfo }) {
    const [textA, setTextA] = useState("");
    const [textB, setTextB] = useState("");

    // Very Basic Line Diff Computation
    const generateDiff = () => {
        const linesA = textA.split('\n');
        const linesB = textB.split('\n');

        const diff = [];
        const maxLines = Math.max(linesA.length, linesB.length);

        for (let i = 0; i < maxLines; i++) {
            const a = linesA[i] ?? null;
            const b = linesB[i] ?? null;

            if (a === b) {
                diff.push({ type: 'unchanged', text: a });
            } else if (a !== null && b === null) {
                diff.push({ type: 'removed', text: a });
            } else if (a === null && b !== null) {
                diff.push({ type: 'added', text: b });
            } else {
                diff.push({ type: 'modified_removed', text: a });
                diff.push({ type: 'modified_added', text: b });
            }
        }
        return diff;
    };

    const diffLines = generateDiff();

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-sm font-medium">Original Text</label>
                    <textarea
                        value={textA}
                        onChange={(e) => setTextA(e.target.value)}
                        placeholder="Paste original text here..."
                        className="w-full h-48 bg-background border px-3 py-2 rounded-md font-mono text-sm resize-none focus-visible:outline-none focus-visible:ring-2 ring-ring"
                    />
                </div>
                <div className="space-y-2">
                    <label className="text-sm font-medium">Modified Text</label>
                    <textarea
                        value={textB}
                        onChange={(e) => setTextB(e.target.value)}
                        placeholder="Paste modified text here..."
                        className="w-full h-48 bg-background border px-3 py-2 rounded-md font-mono text-sm resize-none focus-visible:outline-none focus-visible:ring-2 ring-ring"
                    />
                </div>
            </div>

            <div className="space-y-2 flex flex-col pt-4 border-t">
                <label className="text-sm font-medium flex items-center justify-between">
                    <span>Diff Result</span>
                    <div className="flex gap-4 text-xs">
                        <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-red-500/20 border border-red-500"></div> Removed</span>
                        <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-green-500/20 border border-green-500"></div> Added</span>
                    </div>
                </label>
                <div className="w-full min-h-[400px] max-h-[600px] overflow-auto bg-card border rounded-md font-mono text-sm p-4">
                    {(!textA && !textB) ? (
                        <div className="text-muted-foreground text-center py-12">Enter text in both fields to see the differences.</div>
                    ) : (
                        <div className="whitespace-pre-wrap">
                            {diffLines.map((line, i) => {
                                let bg = "bg-transparent";
                                let text = "text-foreground";
                                let prefix = "  ";

                                if (line.type === 'removed' || line.type === 'modified_removed') {
                                    bg = "bg-red-500/10";
                                    text = "text-red-500";
                                    prefix = "- ";
                                } else if (line.type === 'added' || line.type === 'modified_added') {
                                    bg = "bg-green-500/10";
                                    text = "text-green-500";
                                    prefix = "+ ";
                                }

                                return (
                                    <div key={i} className={`px-2 py-0.5 ${bg} ${text} rounded-sm`}>
                                        <span className="opacity-50 select-none mr-4">{prefix}</span>
                                        {line.text}
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
