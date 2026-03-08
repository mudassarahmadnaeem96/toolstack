"use client";

import { useState } from "react";
import type { ToolInfo } from "@/lib/store";
import { CheckCircle2, ShieldAlert, ShieldCheck, ShieldClose } from "lucide-react";

export default function PasswordStrengthChecker({ toolInfo }: { toolInfo: ToolInfo }) {
    const [password, setPassword] = useState("");

    const evaluatePassword = (pass: string) => {
        let score = 0;
        const checks = {
            length: pass.length >= 8,
            lowercase: /[a-z]/.test(pass),
            uppercase: /[A-Z]/.test(pass),
            numbers: /[0-9]/.test(pass),
            symbols: /[^A-Za-z0-9]/.test(pass)
        };

        if (checks.length) score += 1;
        if (checks.lowercase) score += 1;
        if (checks.uppercase) score += 1;
        if (checks.numbers) score += 1;
        if (checks.symbols) score += 1;
        if (pass.length >= 12) score += 1;
        if (pass.length >= 16) score += 1;

        // Max theoretical score is 7
        return { score, checks };
    };

    const { score, checks } = evaluatePassword(password);

    let strengthText = "";
    let strengthColor = "";
    let Icon = ShieldAlert;

    if (password.length === 0) {
        strengthText = "Waiting for input";
        strengthColor = "bg-muted";
    } else if (score < 3) {
        strengthText = "Weak";
        strengthColor = "bg-red-500";
        Icon = ShieldClose;
    } else if (score < 5) {
        strengthText = "Fair";
        strengthColor = "bg-yellow-500";
    } else if (score < 6) {
        strengthText = "Good";
        strengthColor = "bg-blue-500";
        Icon = ShieldCheck;
    } else {
        strengthText = "Strong";
        strengthColor = "bg-green-500";
        Icon = ShieldCheck;
    }

    const percentage = password.length === 0 ? 0 : Math.min(100, Math.max(10, (score / 7) * 100));

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-4">
                    <div className="bg-card border rounded-xl p-6">
                        <label className="text-sm font-medium mb-2 block">Enter Password to Check</label>
                        <input
                            type="text"
                            name="new-password"
                            autoComplete="off"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            placeholder="Type a password..."
                            className="w-full bg-background border px-4 py-3 rounded-md focus-visible:outline-none focus-visible:ring-2 ring-ring font-mono text-lg"
                        />
                        <p className="text-xs text-muted-foreground mt-2">
                            This tool runs entirely in your browser. Your password is never sent to any server.
                        </p>
                    </div>

                    <div className="bg-card border rounded-xl p-6">
                        <h3 className="font-semibold mb-4">Strength Checklist</h3>
                        <ul className="space-y-3">
                            <li className={`flex items-center gap-3 ${checks.length ? 'text-green-500' : 'text-muted-foreground'}`}>
                                <CheckCircle2 className="w-5 h-5" /> <span>At least 8 characters</span>
                            </li>
                            <li className={`flex items-center gap-3 ${checks.lowercase ? 'text-green-500' : 'text-muted-foreground'}`}>
                                <CheckCircle2 className="w-5 h-5" /> <span>Lowercase letters (a-z)</span>
                            </li>
                            <li className={`flex items-center gap-3 ${checks.uppercase ? 'text-green-500' : 'text-muted-foreground'}`}>
                                <CheckCircle2 className="w-5 h-5" /> <span>Uppercase letters (A-Z)</span>
                            </li>
                            <li className={`flex items-center gap-3 ${checks.numbers ? 'text-green-500' : 'text-muted-foreground'}`}>
                                <CheckCircle2 className="w-5 h-5" /> <span>Numbers (0-9)</span>
                            </li>
                            <li className={`flex items-center gap-3 ${checks.symbols ? 'text-green-500' : 'text-muted-foreground'}`}>
                                <CheckCircle2 className="w-5 h-5" /> <span>Symbols (!@#$%^&*)</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="bg-card border rounded-xl p-8 flex flex-col items-center justify-center text-center h-full min-h-[300px]">
                        <div className={`p-4 rounded-full ${password ? `${strengthColor}/20 text-${strengthColor.replace('bg-', '')}` : 'bg-muted text-muted-foreground'} mb-6 transition-colors`}>
                            {password ? (
                                score >= 5 ? <ShieldCheck className="w-16 h-16" /> : score >= 3 ? <ShieldAlert className="w-16 h-16" /> : <ShieldClose className="w-16 h-16" />
                            ) : (
                                <ShieldAlert className="w-16 h-16" />
                            )}
                        </div>

                        <h3 className="text-3xl font-bold mb-2">{strengthText}</h3>
                        <p className="text-muted-foreground mb-8">
                            {score >= 6 ? "Great job! This password is very secure." :
                                score >= 5 ? "Good, but could be longer for maximum security." :
                                    score >= 3 ? "A bit weak. Try adding symbols or mixing case." :
                                        password ? "Too simple. Easily crackable by bots." :
                                            "Start typing to see realtime analysis."}
                        </p>

                        <div className="w-full max-w-sm h-3 bg-muted rounded-full overflow-hidden">
                            <div
                                className={`h-full ${strengthColor} transition-all duration-500 ease-out`}
                                style={{ width: `${percentage}%` }}
                            ></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
