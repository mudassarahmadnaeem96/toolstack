"use client";

import { useState } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { json } from "@codemirror/lang-json";
import { ToolWorkspace } from "@/components/tool-workspace";
import { Copy, Trash2, FileJson } from "lucide-react";
import type { ToolInfo } from "@/lib/store";

export default function JsonFormatter({ toolInfo }: { toolInfo: ToolInfo }) {
    const [input, setInput] = useState("");
    const [output, setOutput] = useState("");
    const [error, setError] = useState<string | null>(null);

    const formatJSON = () => {
        try {
            if (!input.trim()) {
                setOutput("");
                setError(null);
                return;
            }
            const parsed = JSON.parse(input);
            setOutput(JSON.stringify(parsed, null, 2));
            setError(null);
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : "Invalid JSON");
            setOutput("");
        }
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
        <ToolWorkspace
            title={toolInfo.name}
            description={toolInfo.description}
            actions={[
                { label: "Format JSON", icon: <FileJson />, onClick: formatJSON, variant: "primary" },
                { label: "Copy", icon: <Copy />, onClick: handleCopy, variant: "secondary" },
                { label: "Clear", icon: <Trash2 />, onClick: handleClear, variant: "destructive" },
            ]}
            inputPanel={
                <div className="flex flex-col h-full absolute inset-0">
                    <CodeMirror
                        value={input}
                        height="100%"
                        extensions={[json()]}
                        onChange={(val) => {
                            setInput(val);
                            setError(null);
                        }}
                        theme="dark"
                        className="flex-1 overflow-auto text-sm"
                    />
                    {error && <div className="p-3 bg-destructive/10 text-destructive text-sm font-mono border-t border-destructive/20">{error}</div>}
                </div>
            }
            outputPanel={
                <div className="flex flex-col h-full absolute inset-0">
                    <CodeMirror
                        value={output}
                        height="100%"
                        extensions={[json()]}
                        theme="dark"
                        editable={false}
                        className="flex-1 overflow-auto text-sm"
                    />
                </div>
            }
        />
    );
}
