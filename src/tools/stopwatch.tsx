"use client";

import { useState, useEffect } from "react";
import type { ToolInfo } from "@/lib/store";
import { Play, Pause, Square, Flag } from "lucide-react";

export default function Stopwatch({ toolInfo }: { toolInfo: ToolInfo }) {
    const [time, setTime] = useState(0); // in milliseconds
    const [isRunning, setIsRunning] = useState(false);
    const [laps, setLaps] = useState<number[]>([]);

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (isRunning) {
            interval = setInterval(() => {
                setTime(prev => prev + 10);
            }, 10);
        }
        return () => clearInterval(interval);
    }, [isRunning]);

    const formatTime = (ms: number) => {
        const mins = Math.floor(ms / 60000 % 60);
        const hours = Math.floor(ms / 3600000);
        const secs = Math.floor((ms / 1000) % 60);
        const mili = Math.floor((ms % 1000) / 10);

        let result = "";
        if (hours > 0) result += `${hours.toString().padStart(2, '0')}:`;
        result += `${mins.toString().padStart(2, '0')}:`;
        result += `${secs.toString().padStart(2, '0')}.`;
        return { main: result, ms: mili.toString().padStart(2, '0') };
    };

    const handleStartPause = () => {
        setIsRunning(!isRunning);
    };

    const handleReset = () => {
        setIsRunning(false);
        setTime(0);
        setLaps([]);
    };

    const handleLap = () => {
        setLaps(prev => [time, ...prev]);
    };

    const { main, ms } = formatTime(time);

    return (
        <div className="space-y-6 max-w-2xl mx-auto mt-8">
            <div className="bg-card border rounded-3xl p-8 shadow-sm text-center">
                <div className="mb-10 font-mono flex items-baseline justify-center gap-1">
                    <span className="text-6xl sm:text-7xl font-bold tracking-tighter">{main.slice(0, -1)}</span>
                    <span className="text-3xl text-muted-foreground">.</span>
                    <span className="text-4xl font-semibold tracking-tighter text-muted-foreground">{ms}</span>
                </div>

                <div className="flex items-center justify-center gap-4">
                    <button
                        onClick={handleStartPause}
                        className={`flex items-center justify-center gap-2 px-10 py-4 rounded-full font-bold transition-transform active:scale-95 ${isRunning ? 'bg-secondary text-secondary-foreground hover:bg-secondary/80' : 'bg-primary text-primary-foreground hover:bg-primary/90'}`}
                    >
                        {isRunning ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current translate-x-0.5" />}
                        {isRunning ? 'PAUSE' : 'START'}
                    </button>
                    <button
                        onClick={isRunning ? handleLap : handleReset}
                        disabled={!isRunning && time === 0}
                        className="flex items-center justify-center gap-2 p-4 bg-muted hover:bg-muted/80 text-muted-foreground rounded-full transition-transform active:scale-95 disabled:opacity-50"
                        title={isRunning ? "Lap" : "Reset Timer"}
                    >
                        {isRunning ? <Flag className="w-5 h-5 fill-current" /> : <Square className="w-5 h-5 fill-current" />}
                    </button>
                </div>
            </div>

            {laps.length > 0 && (
                <div className="bg-card border rounded-2xl overflow-hidden shadow-sm">
                    <div className="p-4 border-b bg-muted/30">
                        <h3 className="font-semibold px-2">Laps</h3>
                    </div>
                    <div className="max-h-[300px] overflow-y-auto divide-y">
                        {laps.map((lap, idx) => {
                            const lapNum = laps.length - idx;
                            const prevLap = idx === laps.length - 1 ? 0 : laps[idx + 1];
                            const lapDiff = lap - prevLap;

                            const totalFmt = formatTime(lap);
                            const diffFmt = formatTime(lapDiff);

                            return (
                                <div key={idx} className="flex justify-between p-4 hover:bg-muted/30 font-mono text-sm px-6">
                                    <span className="text-muted-foreground">Lap {lapNum.toString().padStart(2, '0')}</span>
                                    <span className="text-muted-foreground">+{diffFmt.main.slice(0, -1)}.{diffFmt.ms}</span>
                                    <span className="font-semibold">{totalFmt.main.slice(0, -1)}.{totalFmt.ms}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}
