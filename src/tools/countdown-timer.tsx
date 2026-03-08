"use client";

import { useState, useEffect } from "react";
import type { ToolInfo } from "@/lib/store";
import { Play, Pause, Square } from "lucide-react";

export default function CountdownTimer({ toolInfo }: { toolInfo: ToolInfo }) {
    const [hours, setHours] = useState(0);
    const [minutes, setMinutes] = useState(5);
    const [seconds, setSeconds] = useState(0);

    // total milliseconds remaining
    const [timeLeft, setTimeLeft] = useState(5 * 60 * 1000);
    const [isRunning, setIsRunning] = useState(false);

    // Total time set for progress bar calculation
    const [totalTime, setTotalTime] = useState(5 * 60 * 1000);

    const updateTimerSettings = (h: number, m: number, s: number) => {
        setIsRunning(false);
        setHours(Math.max(0, h));
        setMinutes(Math.max(0, m));
        setSeconds(Math.max(0, s));
        const newTotal = (h * 3600 + m * 60 + s) * 1000;
        setTimeLeft(newTotal);
        setTotalTime(newTotal);
    };

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (isRunning && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft(prev => {
                    if (prev <= 10) {
                        setIsRunning(false);
                        return 0;
                    }
                    return prev - 10;
                });
            }, 10);
        }
        return () => clearInterval(interval);
    }, [isRunning, timeLeft]);

    const handleStartPause = () => {
        if (timeLeft <= 0) return;
        setIsRunning(!isRunning);
    };

    const handleReset = () => {
        setIsRunning(false);
        updateTimerSettings(hours, minutes, seconds);
    };

    const displayMins = Math.floor(timeLeft / 60000 % 60);
    const displayHours = Math.floor(timeLeft / 3600000);
    const displaySecs = Math.floor((timeLeft / 1000) % 60);
    const displayMs = Math.floor((timeLeft % 1000) / 10);

    const progress = totalTime > 0 ? (timeLeft / totalTime) * 100 : 0;

    return (
        <div className="space-y-6 flex justify-center mt-8">
            <div className="bg-card border rounded-3xl p-8 max-w-lg w-full shadow-sm text-center">
                {!isRunning && timeLeft === totalTime && (
                    <div className="flex justify-center gap-4 mb-8">
                        <div className="flex flex-col items-center">
                            <label className="text-xs uppercase text-muted-foreground font-bold mb-2">Hours</label>
                            <input
                                type="number"
                                value={hours}
                                onChange={e => updateTimerSettings(parseInt(e.target.value) || 0, minutes, seconds)}
                                className="w-20 text-center bg-background border px-3 py-2 rounded-md font-mono text-xl"
                            />
                        </div>
                        <div className="flex flex-col items-center">
                            <label className="text-xs uppercase text-muted-foreground font-bold mb-2">Minutes</label>
                            <input
                                type="number"
                                value={minutes}
                                onChange={e => updateTimerSettings(hours, parseInt(e.target.value) || 0, seconds)}
                                className="w-20 text-center bg-background border px-3 py-2 rounded-md font-mono text-xl"
                            />
                        </div>
                        <div className="flex flex-col items-center">
                            <label className="text-xs uppercase text-muted-foreground font-bold mb-2">Seconds</label>
                            <input
                                type="number"
                                value={seconds}
                                onChange={e => updateTimerSettings(hours, minutes, parseInt(e.target.value) || 0)}
                                className="w-20 text-center bg-background border px-3 py-2 rounded-md font-mono text-xl"
                            />
                        </div>
                    </div>
                )}

                <div className="mb-10 font-mono flex items-baseline justify-center gap-2">
                    {displayHours > 0 && (
                        <>
                            <span className="text-6xl font-bold tracking-tighter">{displayHours.toString().padStart(2, '0')}</span>
                            <span className="text-3xl text-muted-foreground">:</span>
                        </>
                    )}
                    <span className="text-6xl font-bold tracking-tighter">{displayMins.toString().padStart(2, '0')}</span>
                    <span className="text-3xl text-muted-foreground">:</span>
                    <span className="text-6xl font-bold tracking-tighter">{displaySecs.toString().padStart(2, '0')}</span>
                    <span className="text-3xl text-muted-foreground">.</span>
                    <span className="text-4xl font-semibold tracking-tighter text-muted-foreground">{displayMs.toString().padStart(2, '0')}</span>
                </div>

                <div className="w-full bg-muted h-3 rounded-full mb-10 overflow-hidden">
                    <div
                        className="bg-primary h-full transition-all duration-75 ease-linear"
                        style={{ width: `${progress}%` }}
                    />
                </div>

                <div className="flex items-center justify-center gap-4">
                    <button
                        onClick={handleStartPause}
                        disabled={timeLeft <= 0}
                        className={`flex items-center justify-center gap-2 px-10 py-4 rounded-full font-bold transition-transform active:scale-95 disabled:opacity-50 disabled:active:scale-100 ${isRunning ? 'bg-secondary text-secondary-foreground hover:bg-secondary/80' : 'bg-primary text-primary-foreground hover:bg-primary/90'}`}
                    >
                        {isRunning ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current translate-x-0.5" />}
                        {isRunning ? 'PAUSE' : 'START'}
                    </button>
                    {(!isRunning && timeLeft !== totalTime || timeLeft === 0) && (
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
