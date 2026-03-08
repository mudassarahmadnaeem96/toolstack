"use client";

import { useState, useEffect } from "react";
import { ToolWorkspace } from "@/components/tool-workspace";
import { Copy, RefreshCw } from "lucide-react";
import type { ToolInfo } from "@/lib/store";

export default function PasswordGenerator({ toolInfo }: { toolInfo: ToolInfo }) {
    const [password, setPassword] = useState("");
    const [length, setLength] = useState(16);
    const [includeUppercase, setIncludeUppercase] = useState(true);
    const [includeNumbers, setIncludeNumbers] = useState(true);
    const [includeSymbols, setIncludeSymbols] = useState(true);

    const generatePassword = () => {
        let charset = "abcdefghijklmnopqrstuvwxyz";
        if (includeUppercase) charset += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        if (includeNumbers) charset += "0123456789";
        if (includeSymbols) charset += "!@#$%^&*()_+~`|}{[]:;?><,./-=";

        let newPassword = "";
        const randomArray = new Uint32Array(length);
        crypto.getRandomValues(randomArray);

        for (let i = 0; i < length; i++) {
            newPassword += charset[randomArray[i] % charset.length];
        }
        setPassword(newPassword);
    };

    useEffect(() => {
        generatePassword();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [length, includeUppercase, includeNumbers, includeSymbols]);

    const handleCopy = () => {
        navigator.clipboard.writeText(password);
    };

    // Calculate simple strength metric
    const strength = length > 12 && includeUppercase && includeNumbers && includeSymbols ? "Strong"
        : length >= 8 ? "Medium" : "Weak";

    const strengthColor = strength === "Strong" ? "bg-green-500"
        : strength === "Medium" ? "bg-yellow-500" : "bg-red-500";

    return (
        <ToolWorkspace
            title={toolInfo.name}
            description={toolInfo.description}
            inputPanel={
                <div className="p-6 space-y-8">
                    <div className="space-y-4">
                        <div className="flex justify-between">
                            <label className="text-sm font-medium">Password Length</label>
                            <span className="text-sm font-bold text-primary">{length}</span>
                        </div>
                        <input
                            type="range"
                            min="4" max="64"
                            value={length}
                            onChange={(e) => setLength(parseInt(e.target.value))}
                            className="w-full accent-primary"
                        />
                    </div>

                    <div className="space-y-4">
                        {[
                            { label: "Include Uppercase Letters", checked: includeUppercase, setter: setIncludeUppercase },
                            { label: "Include Numbers", checked: includeNumbers, setter: setIncludeNumbers },
                            { label: "Include Symbols", checked: includeSymbols, setter: setIncludeSymbols },
                        ].map((opt, i) => (
                            <label key={i} className="flex items-center space-x-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={opt.checked}
                                    onChange={(e) => opt.setter(e.target.checked)}
                                    className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
                                />
                                <span className="text-sm font-medium">{opt.label}</span>
                            </label>
                        ))}
                    </div>

                    <button
                        onClick={generatePassword}
                        className="w-full inline-flex items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-12 px-6"
                    >
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Generate New Password
                    </button>
                </div>
            }
            outputPanel={
                <div className="flex flex-col items-center justify-center h-full p-8 bg-card/50">
                    <div className="w-full flex items-center justify-between p-4 bg-background border rounded-lg shadow-inner mb-6">
                        <span className="text-2xl font-mono tracking-wider break-all">{password}</span>
                        <button
                            onClick={handleCopy}
                            className="ml-4 p-2 text-primary hover:bg-primary/10 rounded-md transition-colors shrink-0 flex items-center"
                        >
                            <Copy className="h-5 w-5 mr-1" />
                            Copy
                        </button>
                    </div>

                    <div className="w-full flex items-center space-x-4">
                        <span className="text-sm font-medium">Strength:</span>
                        <div className={`px-3 py-1 rounded-full text-xs font-bold text-white ${strengthColor}`}>
                            {strength}
                        </div>
                    </div>
                </div>
            }
        />
    );
}
