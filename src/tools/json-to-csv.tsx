"use client";

import { useState } from "react";
import { ToolWorkspace } from "@/components/tool-workspace";
import type { ToolInfo } from "@/lib/store";
import Papa from "papaparse";

export default function JsonToCsv({ toolInfo }: { toolInfo: ToolInfo }) {
    const [input, setInput] = useState("");
    const [output, setOutput] = useState("");
    const [error, setError] = useState<string | null>(null);

    const convertToCsv = (text: string) => {
        setInput(text);
        if (!text.trim()) {
            setOutput("");
            setError(null);
            return;
        }

        try {
            const parsed = JSON.parse(text);

            // Papa.unparse accepts array of objects or an object with fields and data
            const csv = Papa.unparse(parsed, {
                quotes: false, // or true if we want strict quotes
                quoteChar: '"',
                escapeChar: '"',
                delimiter: ",",
                header: true,
                newline: "\r\n"
            });

            setOutput(csv);
            setError(null);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Invalid JSON Format");
            setOutput("");
        }
    };

    return (
        <div className="space-y-6">
            {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-md text-red-500 text-sm">
                    {error}
                </div>
            )}

            <ToolWorkspace
                title={toolInfo.name}
                description={toolInfo.description}
                inputPanel={
                    <textarea
                        value={input}
                        onChange={(e) => convertToCsv(e.target.value)}
                        placeholder="Paste JSON array here..."
                        className="w-full h-full min-h-[400px] p-4 bg-background resize-none focus-visible:outline-none font-mono text-sm"
                    />
                }
                outputPanel={
                    <textarea
                        value={output}
                        readOnly
                        placeholder="Output CSV..."
                        className="w-full h-full min-h-[400px] p-4 bg-background resize-none focus-visible:outline-none font-mono text-sm text-muted-foreground"
                    />
                }
            />
        </div>
    );
}
