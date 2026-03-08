"use client";

import { useState } from "react";
import { ToolWorkspace } from "@/components/tool-workspace";
import type { ToolInfo } from "@/lib/store";

export default function UrlEncodeDecode({ toolInfo }: { toolInfo: ToolInfo }) {
    const [input, setInput] = useState("");
    const [output, setOutput] = useState("");
    const [mode, setMode] = useState<"encode" | "decode">("encode");
    const [error, setError] = useState<string | null>(null);

    const processText = (text: string, currentMode: "encode" | "decode") => {
        setInput(text);
        if (!text.trim()) {
            setOutput("");
            setError(null);
            return;
        }

        try {
            if (currentMode === "encode") {
                setOutput(encodeURIComponent(text));
            } else {
                setOutput(decodeURIComponent(text));
            }
            setError(null);
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : "Malformed URI sequence");
            setOutput("");
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex gap-2 p-1 bg-muted rounded-lg w-fit">
                <button
                    onClick={() => {
                        setMode("encode");
                        processText(input, "encode");
                    }}
                    className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${mode === 'encode' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:bg-background/50'}`}
                >
                    Encode URL
                </button>
                <button
                    onClick={() => {
                        setMode("decode");
                        processText(input, "decode");
                    }}
                    className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${mode === 'decode' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:bg-background/50'}`}
                >
                    Decode URL
                </button>
            </div>

            {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-md text-red-500 text-sm">
                    {error}
                </div>
            )}

            <ToolWorkspace
                inputName={mode === "encode" ? "Raw Text" : "Encoded URL"}
                outputName={mode === "encode" ? "Encoded URL" : "Decoded Text"}
                inputText={input}
                outputText={output}
                onInputChange={(val) => processText(val, mode)}
                onOutputChange={() => { }}
                inputLanguage="text"
                outputLanguage="text"
                actions={[
                    {
                        onClick: () => processText(input, mode),
                        icon: "RefreshCw",
                        label: mode === "encode" ? "Encode" : "Decode"
                    }
                ]}
            />
        </div>
    );
}
