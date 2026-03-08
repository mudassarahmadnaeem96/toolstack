"use client";

import { useState, useRef } from "react";
import type { ToolInfo } from "@/lib/store";
import { Upload, Palette } from "lucide-react";

export default function ColorPaletteExtractor({ toolInfo }: { toolInfo: ToolInfo }) {
    const [imageSrc, setImageSrc] = useState<string | null>(null);
    const [colors, setColors] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    const canvasRef = useRef<HTMLCanvasElement>(null);

    const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            setImageSrc(event.target?.result as string);
            setColors([]);
        };
        reader.readAsDataURL(file);
    };

    const rgbToHex = (r: number, g: number, b: number) => {
        return "#" + [r, g, b].map(x => {
            const hex = x.toString(16);
            return hex.length === 1 ? "0" + hex : hex;
        }).join('');
    };

    const extractPalette = () => {
        if (!imageSrc || !canvasRef.current) return;
        setIsLoading(true);

        const img = new Image();
        img.onload = () => {
            const canvas = canvasRef.current!;
            const ctx = canvas.getContext('2d');
            if (!ctx) return;

            // A sneaky trick to find dominant colors:
            // Downscale the image aggressively to a 6x6 grid.
            // The canvas automatic interpolation will average out local pixel clusters into dominant shades.
            const grid = 6;
            canvas.width = grid;
            canvas.height = grid;

            ctx.drawImage(img, 0, 0, grid, grid);
            const imgData = ctx.getImageData(0, 0, grid, grid).data;

            const uniqueColors = new Set<string>();
            const palette: string[] = [];

            for (let i = 0; i < imgData.length; i += 4) {
                const hex = rgbToHex(imgData[i], imgData[i + 1], imgData[i + 2]);
                if (!uniqueColors.has(hex)) {
                    uniqueColors.add(hex);
                    palette.push(hex);
                }
            }

            // To ensure color variety, we could sort by brightness or just pick the first 12 distinct ones
            setColors(palette.slice(0, 12));
            setIsLoading(false);
        };
        img.src = imageSrc;
    };

    return (
        <div className="space-y-6">
            {!imageSrc ? (
                <div className="border-2 border-dashed rounded-xl p-12 text-center flex flex-col items-center justify-center bg-card hover:bg-card/80 transition-colors cursor-pointer relative">
                    <input type="file" accept="image/*" onChange={handleFile} className="absolute inset-0 opacity-0 cursor-pointer" />
                    <Upload className="h-10 w-10 text-muted-foreground mb-4" />
                    <h3 className="font-medium text-lg">Upload Image for Color Analysis</h3>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="space-y-4">
                        <div className="bg-card border rounded-xl p-4 space-y-4">
                            <div className="flex justify-between items-center">
                                <h3 className="font-semibold text-muted-foreground">Original Image</h3>
                                <button onClick={() => { setImageSrc(null); setColors([]); }} className="text-xs text-red-500 hover:underline">Remove</button>
                            </div>
                            <div className="border bg-muted/20 rounded-lg overflow-hidden flex justify-center p-4 cursor-pointer relative group" onClick={extractPalette}>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={imageSrc} alt="Original" className={`max-w-full max-h-[400px] object-contain transition-opacity ${isLoading ? 'opacity-50' : ''}`} />
                                {!colors.length && !isLoading && (
                                    <div className="absolute inset-0 m-auto flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <div className="bg-primary text-primary-foreground px-4 py-2 rounded-full font-medium shadow-lg flex items-center gap-2">
                                            <Palette className="w-4 h-4" /> Extract Colors
                                        </div>
                                    </div>
                                )}
                            </div>

                            {!colors.length && (
                                <button onClick={extractPalette} disabled={isLoading} className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors">
                                    <Palette className="h-5 w-5" /> {isLoading ? "Analyzing..." : "Extract Cohesive Palette"}
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="bg-card border rounded-xl p-6 h-full min-h-[400px]">
                            <h3 className="font-semibold mb-6 flex items-center gap-2">
                                <Palette className="w-5 h-5 text-primary" /> Extracted Color Palette
                            </h3>

                            {!colors.length ? (
                                <div className="h-48 flex items-center justify-center text-muted-foreground border-2 border-dashed rounded-xl">
                                    No palette extracted yet.
                                </div>
                            ) : (
                                <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4">
                                    {colors.map((hex, i) => (
                                        <div key={i} className="flex flex-col border rounded-lg overflow-hidden shadow-sm group">
                                            <div className="h-20 w-full" style={{ backgroundColor: hex }}></div>
                                            <div className="p-3 bg-card font-mono text-xs flex justify-between items-center">
                                                <span>{hex}</span>
                                                <button
                                                    onClick={() => navigator.clipboard.writeText(hex)}
                                                    className="opacity-0 group-hover:opacity-100 hover:text-primary transition-opacity"
                                                    title="Copy Hex"
                                                >
                                                    Copy
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            <canvas ref={canvasRef} className="hidden" />
        </div>
    );
}
