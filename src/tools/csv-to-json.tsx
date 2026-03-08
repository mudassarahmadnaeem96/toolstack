"use client";

import { useState } from "react";
import { ToolWorkspace } from "@/components/tool-workspace";
import type { ToolInfo } from "@/lib/store";
import Papa from "papaparse";

export default function CsvToJson({ toolInfo }: { toolInfo: ToolInfo }) {
    const [input, setInput] = useState("");
    const [output, setOutput] = useState("");
    const [error, setError] = useState<string | null>(null);

    const convertToJson = (text: string) => {
        setInput(text);
        if (!text.trim()) {
            setOutput("");
            setError(null);
            return;
        }

        Papa.parse(text, {
            header: true,
            skipEmptyLines: true,
            complete: (results) => {
                if (results.errors.length > 0) {
                    setError("CSV Parsing Error: " + results.errors[0].message);
                } else {
                    setOutput(JSON.stringify(results.data, null, 2));
                    setError(null);
                }
            }
        });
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
                        onChange={(e) => convertToJson(e.target.value)}
                        placeholder="Paste CSV here..."
                        className="w-full h-full min-h-[400px] p-4 bg-background resize-none focus-visible:outline-none font-mono text-sm"
                    />
                }
                outputPanel={
                    <textarea
                        value={output}
                        readOnly
                        placeholder="Output JSON..."
                        className="w-full h-full min-h-[400px] p-4 bg-background resize-none focus-visible:outline-none font-mono text-sm text-muted-foreground"
                    />
                }
            />
        </div>
    );
}
