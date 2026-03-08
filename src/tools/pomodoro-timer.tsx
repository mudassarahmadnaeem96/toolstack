"use client";

import { useState, useEffect } from "react";
import type { ToolInfo } from "@/lib/store";
import { Play, Pause, Square, Coffee, BrainCircuit } from "lucide-react";

export default function PomodoroTimer({ toolInfo }: { toolInfo: ToolInfo }) {
    const POMODORO_TIME = 25 * 60;
    const BREAK_TIME = 5 * 60;

    const [timeLeft, setTimeLeft] = useState(POMODORO_TIME);
    const [isRunning, setIsRunning] = useState(false);
    const [mode, setMode] = useState<"pomodoro" | "break">("pomodoro");

    useEffect(() => {
        let timer: NodeJS.Timeout;
        if (isRunning && timeLeft > 0) {
            timer = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsRunning(false);
            // Optional: Play a sound here. Focus to Break automatically or just stop.
            if (mode === 'pomodoro') {
                alert("Pomodoro complete! Time for a break.");
                setMode("break");
                setTimeLeft(BREAK_TIME);
            } else {
                alert("Break over! Time to focus.");
                setMode("pomodoro");
                setTimeLeft(POMODORO_TIME);
            }
        }
        return () => clearInterval(timer);
    }, [isRunning, timeLeft, mode]);

    const handleStartPause = () => {
        setIsRunning(!isRunning);
    };

    const handleReset = () => {
        setIsRunning(false);
        setTimeLeft(mode === "pomodoro" ? POMODORO_TIME : BREAK_TIME);
    };

    const switchMode = (newMode: "pomodoro" | "break") => {
        setIsRunning(false);
        setMode(newMode);
        setTimeLeft(newMode === "pomodoro" ? POMODORO_TIME : BREAK_TIME);
    };

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const progress = mode === "pomodoro"
        ? ((POMODORO_TIME - timeLeft) / POMODORO_TIME) * 100
        : ((BREAK_TIME - timeLeft) / BREAK_TIME) * 100;

    return (
        <div className="space-y-6 flex justify-center mt-8">
            <div className="bg-card border rounded-3xl p-8 max-w-md w-full shadow-sm text-center">
                <div className="flex justify-center gap-2 p-1 bg-muted rounded-full w-fit mx-auto mb-10">
                    <button
                        onClick={() => switchMode("pomodoro")}
                        className={`flex items-center gap-2 px-6 py-2 text-sm font-medium rounded-full transition-colors ${mode === 'pomodoro' ? 'bg-primary shadow-sm text-primary-foreground' : 'text-muted-foreground hover:bg-background/50'}`}
                    >
                        <BrainCircuit className="w-4 h-4" /> Focus
                    </button>
                    <button
                        onClick={() => switchMode("break")}
                        className={`flex items-center gap-2 px-6 py-2 text-sm font-medium rounded-full transition-colors ${mode === 'break' ? 'bg-secondary inline-block shadow-sm text-secondary-foreground' : 'text-muted-foreground hover:bg-background/50'}`}
                    >
                        <Coffee className="w-4 h-4" /> Break
                    </button>
                </div>

                <div className="relative w-64 h-64 mx-auto mb-10 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90 absolute inset-0">
                        <circle cx="128" cy="128" r="120" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-muted/30" />
                        <circle
                            cx="128" cy="128" r="120"
                            stroke="currentColor"
                            strokeWidth="8"
                            fill="transparent"
                            strokeDasharray={2 * Math.PI * 120}
                            strokeDashoffset={2 * Math.PI * 120 * (1 - progress / 100)}
                            className={`${mode === 'pomodoro' ? 'text-primary' : 'text-green-500'} transition-all duration-1000 ease-linear`}
                            strokeLinecap="round"
                        />
                    </svg>
                    <h2 className="text-6xl font-bold font-mono tracking-tighter">
                        {formatTime(timeLeft)}
                    </h2>
                </div>

                <div className="flex items-center justify-center gap-4">
                    <button
                        onClick={handleStartPause}
                        className={`flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold transition-transform active:scale-95 ${isRunning ? 'bg-secondary text-secondary-foreground hover:bg-secondary/80' : 'bg-primary text-primary-foreground hover:bg-primary/90'}`}
                    >
                        {isRunning ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current translate-x-0.5" />}
                        {isRunning ? 'PAUSE' : 'START'}
                    </button>
                    {!isRunning && timeLeft !== (mode === 'pomodoro' ? POMODORO_TIME : BREAK_TIME) && (
                        <button
                            onClick={handleReset}
                            className="p-4 bg-muted hover:bg-muted/80 text-muted-foreground rounded-full transition-transform active:scale-95"
                            title="Reset Timer"
                        >
                            <Square className="w-5 h-5 fill-current" />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
