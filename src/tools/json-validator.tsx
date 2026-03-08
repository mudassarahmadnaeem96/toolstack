"use client";

import { useState } from "react";
import { ToolWorkspace } from "@/components/tool-workspace";
import { CheckCircle, XCircle } from "lucide-react";
import type { ToolInfo } from "@/lib/store";

export default function JsonValidator({ toolInfo }: { toolInfo: ToolInfo }) {
    const [input, setInput] = useState("");
    const [status, setStatus] = useState<"idle" | "valid" | "invalid">("idle");
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const validateJson = () => {
        if (!input.trim()) {
            setStatus("idle");
            setErrorMessage(null);
            return;
        }

        try {
            JSON.parse(input);
            setStatus("valid");
            setErrorMessage("Valid JSON");
        } catch (err: unknown) {
            setStatus("invalid");
            setErrorMessage(err instanceof Error ? err.message : "Invalid JSON syntax");
        }
    };

    return (
        <div className="space-y-6">
            <div className="bg-card border rounded-xl p-4 flex flex-col md:flex-row gap-4 items-center justify-between">
                <div>
                    <h2 className="text-lg font-semibold flex items-center gap-2">
                        {status === "idle" && <CheckCircle className="h-5 w-5 text-muted-foreground" />}
                        {status === "valid" && <CheckCircle className="h-5 w-5 text-green-500" />}
                        {status === "invalid" && <XCircle className="h-5 w-5 text-red-500" />}
                        Validation Status: <span className="capitalize">{status}</span>
                    </h2>
                    {errorMessage && (
                        <p className={`text-sm mt-1 ${status === 'valid' ? 'text-green-500' : 'text-red-500 font-mono'}`}>
                            {errorMessage}
                        </p>
                    )}
                </div>
                <button
                    onClick={validateJson}
                    className="px-6 py-2 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors"
                >
                    Validate JSON
                </button>
            </div>

            <ToolWorkspace
                inputName="JSON Input"
                outputName="None"
                inputText={input}
                outputText={""}
                onInputChange={(val) => {
                    setInput(val);
                    setStatus("idle");
                    setErrorMessage(null);
                }}
                onOutputChange={() => { }}
                inputLanguage="json"
                outputLanguage="json"
                hideOutput={true}
                actions={[{
                    onClick: () => {
                        setInput("");
                        setStatus("idle");
                        setErrorMessage(null);
                    },
                    icon: "Trash2",
                    label: "Clear"
                }]}
            />
        </div>
    );
}
