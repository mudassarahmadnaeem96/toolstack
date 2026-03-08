"use client";

import { useState } from "react";
import { ToolWorkspace } from "@/components/tool-workspace";
import type { ToolInfo } from "@/lib/store";
import CryptoJS from "crypto-js";

export default function TextEncryptDecrypt({ toolInfo }: { toolInfo: ToolInfo }) {
    const [input, setInput] = useState("");
    const [output, setOutput] = useState("");
    const [secret, setSecret] = useState("");
    const [mode, setMode] = useState<"encrypt" | "decrypt">("encrypt");
    const [error, setError] = useState<string | null>(null);

    const processText = (text: string, currentMode: "encrypt" | "decrypt", key: string) => {
        setInput(text);
        if (!text.trim() || !key.trim()) {
            setOutput("");
            setError(null);
            return;
        }

        try {
            if (currentMode === "encrypt") {
                const encrypted = CryptoJS.AES.encrypt(text, key).toString();
                setOutput(encrypted);
            } else {
                const decrypted = CryptoJS.AES.decrypt(text, key).toString(CryptoJS.enc.Utf8);
                if (!decrypted) {
                    throw new Error("Invalid secret key or corrupted payload.");
                }
                setOutput(decrypted);
            }
            setError(null);
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : "Encryption/Decryption Failed. Check your secret key.");
            setOutput("");
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1 bg-card border rounded-xl p-4 space-y-4">
                    <h3 className="font-semibold pb-2 border-b">Encryption Settings (AES-256)</h3>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-red-500 flex items-center gap-2">
                            Secret Passphrase / Key
                        </label>
                        <input
                            type="password"
                            value={secret}
                            onChange={(e) => {
                                setSecret(e.target.value);
                                processText(input, mode, e.target.value);
                            }}
                            placeholder="Enter a strong secret..."
                            className="w-full bg-background border px-3 py-2 rounded-md focus-visible:outline-none focus-visible:ring-2 ring-ring font-mono"
                        />
                        <p className="text-xs text-muted-foreground pt-1">Don't lose this! You cannot decrypt without the exact same passphrase.</p>
                    </div>
                </div>

                <div className="bg-card border rounded-xl p-4 flex flex-col justify-center space-y-4 min-w-[200px]">
                    <h3 className="font-semibold pb-2 border-b">Operation Mode</h3>
                    <div className="flex flex-col gap-2 p-1 bg-muted rounded-lg w-full">
                        <button
                            onClick={() => {
                                setMode("encrypt");
                                processText(input, "encrypt", secret);
                            }}
                            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${mode === 'encrypt' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:bg-background/50'}`}
                        >
                            Encrypt Text
                        </button>
                        <button
                            onClick={() => {
                                setMode("decrypt");
                                processText(input, "decrypt", secret);
                            }}
                            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${mode === 'decrypt' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:bg-background/50'}`}
                        >
                            Decrypt Text
                        </button>
                    </div>
                </div>
            </div>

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
                        onChange={(e) => processText(e.target.value, mode, secret)}
                        placeholder={mode === "encrypt" ? "Data to encrypt..." : "AES-256 Payload..."}
                        className="w-full h-full min-h-[400px] p-4 bg-background resize-none focus-visible:outline-none font-mono text-sm"
                    />
                }
                outputPanel={
                    <textarea
                        value={output}
                        readOnly
                        placeholder={mode === "encrypt" ? "Encrypted output..." : "Decrypted text..."}
                        className="w-full h-full min-h-[400px] p-4 bg-background resize-none focus-visible:outline-none font-mono text-sm text-muted-foreground"
                    />
                }
            />
        </div>
    );
}
