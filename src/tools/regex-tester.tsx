"use client";

import { useState, useMemo } from "react";
import type { ToolInfo } from "@/lib/store";
import { RefreshCw, Copy, Trash2 } from "lucide-react";

export default function RegexTester({ toolInfo }: { toolInfo: ToolInfo }) {
    const [pattern, setPattern] = useState("");
    const [flags, setFlags] = useState("g");
    const [testString, setTestString] = useState("");

    const results = useMemo(() => {
        if (!pattern) return null;

        try {
            const regex = new RegExp(pattern, flags);
            let matches: RegExpMatchArray[] = [];

            if (flags.includes('g')) {
                matches = Array.from(testString.matchAll(regex));
            } else {
                const match = testString.match(regex);
                if (match) matches = [match];
            }

            return {
                isValid: true,
                matches: matches,
                error: null
            };
        } catch (err: unknown) {
            return {
                isValid: false,
                matches: [],
                error: err instanceof Error ? err.message : "Invalid Regular Expression"
            };
        }
    }, [pattern, flags, testString]);

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="md:col-span-3 space-y-2">
                    <label className="text-sm font-medium">Regular Expression</label>
                    <div className="flex bg-background border rounded-md focus-within:ring-2 ring-ring">
                        <span className="flex items-center px-3 text-muted-foreground border-r bg-muted/50 rounded-l-md font-mono">/</span>
                        <input
                            type="text"
                            value={pattern}
                            onChange={(e) => setPattern(e.target.value)}
                            placeholder="^([a-z0-9]+)$"
                            className="flex-1 bg-transparent px-3 py-2 font-mono outline-none"
                        />
                        <span className="flex items-center px-3 text-muted-foreground border-l bg-muted/50 font-mono">/</span>
                        <input
                            type="text"
                            value={flags}
                            onChange={(e) => setFlags(e.target.value)}
                            className="w-16 bg-transparent px-2 py-2 font-mono outline-none text-center rounded-r-md"
                            placeholder="gim"
                        />
                    </div>
                    {results?.error && (
                        <p className="text-red-500 text-sm mt-1">{results.error}</p>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2 flex flex-col">
                    <label className="text-sm font-medium">Test String</label>
                    <textarea
                        value={testString}
                        onChange={(e) => setTestString(e.target.value)}
                        placeholder="Enter text to test your regex against..."
                        className="flex-1 min-h-[300px] w-full bg-background border rounded-md p-4 font-mono resize-none focus-visible:outline-none focus-visible:ring-2 ring-ring"
                    />
                </div>
                <div className="space-y-2 flex flex-col h-full">
                    <label className="text-sm font-medium">Match Results</label>
                    <div className="flex-1 min-h-[300px] w-full bg-card border rounded-md overflow-y-auto">
                        <div className="p-4 border-b bg-muted/20 flex justify-between items-center">
                            <span className="text-sm font-medium">
                                {results?.isValid ? `${results.matches.length} matches found` : 'Waiting for valid regex...'}
                            </span>
                        </div>
                        <div className="p-4 space-y-3 font-mono text-sm break-all">
                            {results?.isValid && results.matches.length > 0 ? (
                                results.matches.map((match, i) => (
                                    <div key={i} className="p-3 bg-muted/30 rounded border">
                                        <div className="font-semibold text-primary mb-1">
                                            Match {i + 1}
                                        </div>
                                        <div>
                                            {match[0] === '' ? <span className="text-muted-foreground italic">&lt;empty string&gt;</span> : match[0]}
                                        </div>
                                        {match.length > 1 && (
                                            <div className="mt-2 text-xs border-t pt-2 space-y-1">
                                                <div className="text-muted-foreground mb-1 font-sans font-semibold">Groups</div>
                                                {Array.from(match).slice(1).map((group, groupIdx) => (
                                                    <div key={groupIdx} className="flex gap-2">
                                                        <span className="text-muted-foreground">[{groupIdx + 1}]:</span>
                                                        <span>{group === undefined ? <span className="italic">undefined</span> : group}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))
                            ) : (
                                <div className="text-muted-foreground text-center py-8">
                                    No matches to display.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
