"use client";

import { useState } from "react";
import { ToolWorkspace } from "@/components/tool-workspace";
import type { ToolInfo } from "@/lib/store";

export default function CaseConverter({ toolInfo }: { toolInfo: ToolInfo }) {
    const [input, setInput] = useState("");
    const [output, setOutput] = useState("");
    const [mode, setMode] = useState<"upper" | "lower" | "title" | "sentence" | "camel" | "snake" | "kebab">("upper");

    const convertCase = (text: string, currentMode: typeof mode) => {
        setInput(text);
        if (!text) {
            setOutput("");
            return;
        }

        let res = "";
        switch (currentMode) {
            case "upper":
                res = text.toUpperCase();
                break;
            case "lower":
                res = text.toLowerCase();
                break;
            case "title":
                res = text.toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
                break;
            case "sentence":
                res = text.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, c => c.toUpperCase());
                break;
            case "camel":
                res = text.toLowerCase().replace(/[^a-zA-Z0-9]+(.)/g, (m, chr) => chr.toUpperCase());
                break;
            case "snake":
                res = text.match(/[A-Z]{2,}(?=[A-Z][a-z]+[0-9]*|\b)|[A-Z]?[a-z]+[0-9]*|[A-Z]|[0-9]+/g)?.map(x => x.toLowerCase()).join('_') || text;
                break;
            case "kebab":
                res = text.match(/[A-Z]{2,}(?=[A-Z][a-z]+[0-9]*|\b)|[A-Z]?[a-z]+[0-9]*|[A-Z]|[0-9]+/g)?.map(x => x.toLowerCase()).join('-') || text;
                break;
            default:
                res = text;
        }
        setOutput(res);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap gap-2 p-1 bg-muted rounded-lg w-fit">
                {(["upper", "lower", "title", "sentence", "camel", "snake", "kebab"] as const).map((m) => (
                    <button
                        key={m}
                        onClick={() => {
                            setMode(m);
                            convertCase(input, m);
                        }}
                        className={`px-4 py-2 text-sm font-medium rounded-md transition-colors capitalize ${mode === m ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:bg-background/50'}`}
                    >
                        {m} Case
                    </button>
                ))}
            </div>

            <ToolWorkspace
                inputName="Original Text"
                outputName="Converted Text"
                inputText={input}
                outputText={output}
                onInputChange={(val) => convertCase(val, mode)}
                onOutputChange={(val) => setOutput(val)}
                inputLanguage="text"
                outputLanguage="text"
                actions={[]}
            />
        </div>
    );
}
