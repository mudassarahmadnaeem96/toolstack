"use client";

import { useState, useRef } from "react";
import type { ToolInfo } from "@/lib/store";
import { Upload, Download, RefreshCw } from "lucide-react";

export default function ImageConverter({ toolInfo }: { toolInfo: ToolInfo }) {
    const [imageSrc, setImageSrc] = useState<string | null>(null);
    const [originalName, setOriginalName] = useState("");
    const [format, setFormat] = useState<"image/png" | "image/jpeg" | "image/webp">("image/png");
    const [convertedImage, setConvertedImage] = useState<string | null>(null);

    const canvasRef = useRef<HTMLCanvasElement>(null);

    const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setOriginalName(file.name.split('.')[0] || "image");
        const reader = new FileReader();
        reader.onload = (event) => {
            setImageSrc(event.target?.result as string);
            setConvertedImage(null);
        };
        reader.readAsDataURL(file);
    };

    const handleConvert = () => {
        if (!imageSrc || !canvasRef.current) return;
        const img = new Image();
        img.onload = () => {
            const canvas = canvasRef.current!;
            const ctx = canvas.getContext('2d');
            if (!ctx) return;

            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);

            setConvertedImage(canvas.toDataURL(format, 0.92));
        };
        img.src = imageSrc;
    };

    const getExtension = (mime: string) => {
        return mime.split('/')[1];
    };

    return (
        <div className="space-y-6">
            {!imageSrc ? (
                <div className="border-2 border-dashed rounded-xl p-12 text-center flex flex-col items-center justify-center bg-card hover:bg-card/80 transition-colors cursor-pointer relative">
                    <input type="file" accept="image/*" onChange={handleFile} className="absolute inset-0 opacity-0 cursor-pointer" />
                    <Upload className="h-10 w-10 text-muted-foreground mb-4" />
                    <h3 className="font-medium text-lg">Upload Image to Convert</h3>
                    <p className="text-sm text-muted-foreground mt-1">Fast format conversion locally</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-1 space-y-4 bg-card border rounded-xl p-4 h-fit">
                        <div className="flex justify-between items-center border-b pb-2 mb-2">
                            <h3 className="font-semibold">Conversion Settings</h3>
                            <button onClick={() => { setImageSrc(null); setConvertedImage(null); }} className="text-xs text-red-500 hover:underline">Remove</button>
                        </div>

                        <div className="space-y-3">
                            <label className="text-sm font-medium">Target Format</label>
                            <select
                                value={format}
                                onChange={e => setFormat(e.target.value as any)}
                                className="w-full bg-background border px-3 py-2 rounded-md focus-visible:outline-none focus-visible:ring-2 ring-ring"
                            >
                                <option value="image/png">PNG Format</option>
                                <option value="image/jpeg">JPG / JPEG Format</option>
                                <option value="image/webp">WEBP Format</option>
                            </select>

                            <p className="text-xs text-muted-foreground mt-2">Conversion is instantaneous and completely private.</p>

                            <button onClick={handleConvert} className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors mt-6">
                                <RefreshCw className="h-4 w-4" /> Convert Image
                            </button>
                        </div>
                    </div>

                    <div className="lg:col-span-2 space-y-4">
                        {convertedImage ? (
                            <div className="bg-card border rounded-xl p-4 space-y-4">
                                <div className="flex justify-between items-center">
                                    <h3 className="font-semibold">Converted Result</h3>
                                    <a href={convertedImage} download={`${originalName}.${getExtension(format)}`} className="flex items-center gap-2 px-4 py-1.5 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90">
                                        <Download className="h-4 w-4" /> Download .{getExtension(format).toUpperCase()}
                                    </a>
                                </div>
                                <div className="border bg-muted/20 rounded-lg overflow-hidden flex justify-center p-4">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={convertedImage} alt="Converted" className="max-w-full max-h-[500px] object-contain" />
                                </div>
                            </div>
                        ) : (
                            <div className="bg-card border rounded-xl p-4 space-y-4">
                                <h3 className="font-semibold text-muted-foreground">Original Image Layout</h3>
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
