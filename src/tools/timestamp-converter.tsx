"use client";

import { useState, useEffect } from "react";
import { ToolWorkspace } from "@/components/tool-workspace";
import type { ToolInfo } from "@/lib/store";

export default function TimestampConverter({ toolInfo }: { toolInfo: ToolInfo }) {
    const [timestampInput, setTimestampInput] = useState("");
    const [dateOutput, setDateOutput] = useState("");

    const [dateInput, setDateInput] = useState("");
    const [timestampOutput, setTimestampOutput] = useState("");

    const [mode, setMode] = useState<"to-date" | "to-timestamp">("to-date");

    useEffect(() => {
        // Initialize with current time
        const now = new Date();
        setTimestampInput(Math.floor(now.getTime() / 1000).toString());
        setDateInput(now.toISOString());
    }, []);

    const handleTimestampChange = (val: string) => {
        setTimestampInput(val);
        if (!val.trim()) {
            setDateOutput("");
            return;
        }

        const ts = parseInt(val, 10);
        if (isNaN(ts)) {
            setDateOutput("Invalid Timestamp");
            return;
        }

        // Support both seconds and milliseconds heuristically
        const date = new Date(val.length > 11 ? ts : ts * 1000);

        if (isNaN(date.getTime())) {
            setDateOutput("Invalid Date");
        } else {
            setDateOutput(`UTC: ${date.toUTCString()}
Local: ${date.toString()}
ISO: ${date.toISOString()}`);
        }
    };

    const handleDateChange = (val: string) => {
        setDateInput(val);
        if (!val.trim()) {
            setTimestampOutput("");
            return;
        }

        const date = new Date(val);
        if (isNaN(date.getTime())) {
            setTimestampOutput("Invalid Date Format");
        } else {
            setTimestampOutput(`Seconds (Unix): ${Math.floor(date.getTime() / 1000)}
Milliseconds: ${date.getTime()}`);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex gap-2 p-1 bg-muted rounded-lg w-fit">
                <button
                    onClick={() => setMode("to-date")}
                    className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${mode === 'to-date' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:bg-background/50'}`}
                >
                    Timestamp to Date
                </button>
                <button
                    onClick={() => setMode("to-timestamp")}
                    className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${mode === 'to-timestamp' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:bg-background/50'}`}
                >
                    Date to Timestamp
                </button>
            </div>

            <ToolWorkspace
                inputName={mode === "to-date" ? "Unix Timestamp" : "Date String (ISO/Standard)"}
                outputName={mode === "to-date" ? "Human Readable Date" : "Unix Timestamp"}
                inputText={mode === "to-date" ? timestampInput : dateInput}
                outputText={mode === "to-date" ? dateOutput : timestampOutput}
                onInputChange={(val) => {
                    if (mode === "to-date") handleTimestampChange(val);
                    else handleDateChange(val);
                }}
                onOutputChange={() => { }}
                inputLanguage="text"
                outputLanguage="text"
                actions={[]}
            />
        </div>
    );
}
