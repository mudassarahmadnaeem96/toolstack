"use client";

import { useState } from "react";
import { ToolWorkspace } from "@/components/tool-workspace";
import { Copy, Trash2, ArrowLeftRight } from "lucide-react";
import type { ToolInfo } from "@/lib/store";

export default function Base64EncodeDecode({ toolInfo }: { toolInfo: ToolInfo }) {
    const [input, setInput] = useState("");
    const [output, setOutput] = useState("");
    const [mode, setMode] = useState<"encode" | "decode">("encode");
    const [error, setError] = useState<string | null>(null);

    const processData = (text: string, currentMode: "encode" | "decode") => {
        try {
            if (!text) {
                setOutput("");
                setError(null);
                return;
            }

            if (currentMode === "encode") {
                setOutput(btoa(unescape(encodeURIComponent(text))));
            } else {
                setOutput(decodeURIComponent(escape(atob(text))));
            }
            setError(null);
        } catch {
            setError(`Failed to ${currentMode}: Invalid input`);
            setOutput("");
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const val = e.target.value;
        setInput(val);
        processData(val, mode);
    };

    const toggleMode = () => {
        setMode(prev => {
            const newMode = prev === "encode" ? "decode" : "encode";
            processData(input, newMode);
            return newMode;
        });
    };

    const handleCopy = () => {
        if (output) navigator.clipboard.writeText(output);
    };

    const handleClear = () => {
        setInput("");
        setOutput("");
        setError(null);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-center mb-6">
                <div className="bg-muted p-1 rounded-lg inline-flex">
                    <button
                        onClick={() => { setMode("encode"); processData(input, "encode"); }}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${mode === "encode" ? "bg-background shadow-sm" : "hover:bg-background/50"}`}
                    >
                        Encode to Base64
                    </button>
                    <button
                        onClick={() => { setMode("decode"); processData(input, "decode"); }}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${mode === "decode" ? "bg-background shadow-sm" : "hover:bg-background/50"}`}
                    >
                        Decode from Base64
                    </button>
                </div>
            </div>

            <ToolWorkspace
                title={toolInfo.name}
                description={toolInfo.description}
                actions={[
                    { label: mode === "encode" ? "Switch to Decode" : "Switch to Encode", icon: <ArrowLeftRight />, onClick: toggleMode, variant: "primary" },
                    { label: "Copy Result", icon: <Copy />, onClick: handleCopy, variant: "secondary" },
                    { label: "Clear", icon: <Trash2 />, onClick: handleClear, variant: "destructive" },
                ]}
                inputPanel={
                    <textarea
                        value={input}
                        onChange={handleInputChange}
                        placeholder={mode === "encode" ? "Type text to encode..." : "Paste Base64 string to decode..."}
                        className="w-full h-full min-h-[400px] p-4 bg-background border-none focus:outline-none focus:ring-0 resize-none font-mono text-sm"
                    />
                }
                outputPanel={
                    <div className="flex flex-col h-full absolute inset-0">
                        <textarea
                            value={output}
                            readOnly
                            placeholder="Result will appear here..."
                            className="flex-1 w-full p-4 bg-muted/30 border-none focus:outline-none resize-none font-mono text-sm"
                        />
                        {error && <div className="p-3 bg-destructive/10 text-destructive text-sm font-medium">{error}</div>}
                    </div>
                }
            />
        </div>
    );
}
