"use client";

import { useState, useRef } from "react";
import type { ToolInfo } from "@/lib/store";
import { Upload, Download, Maximize } from "lucide-react";

export default function ImageResizer({ toolInfo }: { toolInfo: ToolInfo }) {
    const [imageSrc, setImageSrc] = useState<string | null>(null);
    const [originalDim, setOriginalDim] = useState({ w: 0, h: 0 });
    const [width, setWidth] = useState("");
    const [height, setHeight] = useState("");
    const [maintainRatio, setMaintainRatio] = useState(true);
    const [resizedImage, setResizedImage] = useState<string | null>(null);

    const canvasRef = useRef<HTMLCanvasElement>(null);

    const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            const img = new Image();
            img.onload = () => {
                setOriginalDim({ w: img.width, h: img.height });
                setWidth(img.width.toString());
                setHeight(img.height.toString());
                setImageSrc(event.target?.result as string);
                setResizedImage(null);
            };
            img.src = event.target?.result as string;
        };
        reader.readAsDataURL(file);
    };

    const handleWidthChange = (val: string) => {
        setWidth(val);
        const w = parseInt(val) || 0;
        if (maintainRatio && originalDim.w > 0 && w > 0) {
            setHeight(Math.round(w * (originalDim.h / originalDim.w)).toString());
        }
    };

    const handleHeightChange = (val: string) => {
        setHeight(val);
        const h = parseInt(val) || 0;
        if (maintainRatio && originalDim.h > 0 && h > 0) {
            setWidth(Math.round(h * (originalDim.w / originalDim.h)).toString());
        }
    };

    const handleResize = () => {
        if (!imageSrc || !canvasRef.current) return;
        const img = new Image();
        img.onload = () => {
            const canvas = canvasRef.current!;
            const ctx = canvas.getContext('2d');
            if (!ctx) return;

            const targetW = parseInt(width) || originalDim.w;
            const targetH = parseInt(height) || originalDim.h;

            canvas.width = targetW;
            canvas.height = targetH;
            ctx.drawImage(img, 0, 0, targetW, targetH);
            setResizedImage(canvas.toDataURL("image/png"));
        };
        img.src = imageSrc;
    };

    return (
        <div className="space-y-6">
            {!imageSrc ? (
                <div className="border-2 border-dashed rounded-xl p-12 text-center flex flex-col items-center justify-center bg-card hover:bg-card/80 transition-colors cursor-pointer relative">
                    <input type="file" accept="image/*" onChange={handleFile} className="absolute inset-0 opacity-0 cursor-pointer" />
                    <Upload className="h-10 w-10 text-muted-foreground mb-4" />
                    <h3 className="font-medium text-lg">Click or drag image to upload</h3>
                    <p className="text-sm text-muted-foreground mt-1">Supports PNG, JPG, WEBP</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-1 space-y-4 bg-card border rounded-xl p-4 h-fit">
                        <div className="flex justify-between items-center border-b pb-2 mb-2">
                            <h3 className="font-semibold">Resize Settings</h3>
                            <button onClick={() => { setImageSrc(null); setResizedImage(null); }} className="text-xs text-red-500 hover:underline">Remove</button>
                        </div>

                        <div className="space-y-2 text-sm text-muted-foreground pb-2 border-b mb-2">
                            Original: {originalDim.w} x {originalDim.h} px
                        </div>

                        <div className="space-y-3">
                            <label className="text-sm font-medium">Width (px)</label>
                            <input type="number" value={width} onChange={e => handleWidthChange(e.target.value)} className="w-full bg-background border px-3 py-2 rounded-md focus-visible:outline-none focus-visible:ring-2 ring-ring" />

                            <label className="text-sm font-medium">Height (px)</label>
                            <input type="number" value={height} onChange={e => handleHeightChange(e.target.value)} className="w-full bg-background border px-3 py-2 rounded-md focus-visible:outline-none focus-visible:ring-2 ring-ring" />

                            <label className="flex items-center gap-2 text-sm font-medium cursor-pointer mt-4">
                                <input type="checkbox" checked={maintainRatio} onChange={e => setMaintainRatio(e.target.checked)} className="rounded border-input text-primary focus:ring-primary h-4 w-4" />
                                Lock Aspect Ratio
                            </label>

                            <button onClick={handleResize} className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors mt-6">
                                <Maximize className="h-4 w-4" /> Resize Image
                            </button>
                        </div>
                    </div>

                    <div className="lg:col-span-2 space-y-4">
                        {resizedImage ? (
                            <div className="bg-card border rounded-xl p-4 space-y-4">
                                <div className="flex justify-between items-center">
                                    <h3 className="font-semibold">Resized Result</h3>
                                    <a href={resizedImage} download="resized-image.png" className="flex items-center gap-2 px-4 py-1.5 bg-secondary text-secondary-foreground rounded-md text-sm font-medium hover:bg-secondary/80">
                                        <Download className="h-4 w-4" /> Download
                                    </a>
                                </div>
                                <div className="border bg-muted/20 rounded-lg overflow-hidden flex justify-center p-4">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={resizedImage} alt="Resized" className="max-w-full max-h-[500px] object-contain" />
                                </div>
                            </div>
                        ) : (
                            <div className="bg-card border rounded-xl p-4 space-y-4">
                                <h3 className="font-semibold text-muted-foreground">Original Image Preview</h3>
                                <div className="border bg-muted/20 rounded-lg overflow-hidden flex justify-center p-4 opacity-70">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={imageSrc} alt="Original" className="max-w-full max-h-[500px] object-contain" />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            <canvas ref={canvasRef} className="hidden" />
        </div>
    );
}
