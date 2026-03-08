"use client";

import { useState, useEffect } from "react";
import { ToolWorkspace } from "@/components/tool-workspace";
import type { ToolInfo } from "@/lib/store";
import CryptoJS from "crypto-js";

export default function HashGenerator({ toolInfo }: { toolInfo: ToolInfo }) {
    const [input, setInput] = useState("");
    const [output, setOutput] = useState("");
    const [algorithm, setAlgorithm] = useState<"MD5" | "SHA1" | "SHA256" | "SHA512">("SHA256");

    useEffect(() => {
        if (!input.trim()) {
            setOutput("");
            return;
        }

        try {
            let hash = "";
            switch (algorithm) {
                case "MD5":
                    hash = CryptoJS.MD5(input).toString();
                    break;
                case "SHA1":
                    hash = CryptoJS.SHA1(input).toString();
                    break;
                case "SHA256":
                    hash = CryptoJS.SHA256(input).toString();
                    break;
                case "SHA512":
                    hash = CryptoJS.SHA512(input).toString();
                    break;
            }
            setOutput(hash);
        } catch (err) {
            setOutput("Error generating hash");
        }
    }, [input, algorithm]);

    return (
        <div className="space-y-6">
            <div className="p-4 bg-card border rounded-xl flex items-center gap-4">
                <label className="text-sm font-medium">Hashing Algorithm:</label>
                <select
                    value={algorithm}
                    onChange={(e) => setAlgorithm(e.target.value as any)}
                    className="bg-background border px-3 py-2 rounded-md focus-visible:outline-none focus-visible:ring-2 ring-ring"
                >
                    <option value="MD5">MD5 (Insecure)</option>
                    <option value="SHA1">SHA-1</option>
                    <option value="SHA256">SHA-256 (Recommended)</option>
                    <option value="SHA512">SHA-512</option>
                </select>
            </div>

            <ToolWorkspace
                inputName="Cleartext String"
                outputName={`${algorithm} Hash Result`}
                inputText={input}
                outputText={output}
                onInputChange={(val) => setInput(val)}
                onOutputChange={() => { }}
                inputLanguage="text"
                outputLanguage="text"
                actions={[]}
            />
        </div>
    );
}
