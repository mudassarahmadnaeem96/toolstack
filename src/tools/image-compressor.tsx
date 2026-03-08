"use client";

import { useState, useRef } from "react";
import type { ToolInfo } from "@/lib/store";
import { Upload, Download, Minimize } from "lucide-react";

export default function ImageCompressor({ toolInfo }: { toolInfo: ToolInfo }) {
    const [imageSrc, setImageSrc] = useState<string | null>(null);
    const [originalFile, setOriginalFile] = useState<File | null>(null);
    const [quality, setQuality] = useState(0.7); // 70%
    const [compressedImage, setCompressedImage] = useState<string | null>(null);
    const [compressedSize, setCompressedSize] = useState<number>(0);

    const canvasRef = useRef<HTMLCanvasElement>(null);

    const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setOriginalFile(file);
        const reader = new FileReader();
        reader.onload = (event) => {
            setImageSrc(event.target?.result as string);
            setCompressedImage(null);
        };
        reader.readAsDataURL(file);
    };

    const handleCompress = () => {
        if (!imageSrc || !canvasRef.current) return;
        const img = new Image();
        img.onload = () => {
            const canvas = canvasRef.current!;
            const ctx = canvas.getContext('2d');
            if (!ctx) return;

            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);

            // Compress by converting back to JPEG or WebP with quality parameter
            const compressedDataUrl = canvas.toDataURL("image/jpeg", quality);

            // Calculate base64 size roughly
            const base64str = compressedDataUrl.split(',')[1];
            const sizeInBytes = atob(base64str).length;

            setCompressedSize(sizeInBytes);
            setCompressedImage(compressedDataUrl);
        };
        img.src = imageSrc;
    };

    return (
        <div className="space-y-6">
            {!imageSrc ? (
                <div className="border-2 border-dashed rounded-xl p-12 text-center flex flex-col items-center justify-center bg-card hover:bg-card/80 transition-colors cursor-pointer relative">
                    <input type="file" accept="image/*" onChange={handleFile} className="absolute inset-0 opacity-0 cursor-pointer" />
                    <Upload className="h-10 w-10 text-muted-foreground mb-4" />
                    <h3 className="font-medium text-lg">Upload image to compress</h3>
                    <p className="text-sm text-muted-foreground mt-1">Files compress entirely in your browser</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-1 space-y-4 bg-card border rounded-xl p-4 h-fit">
                        <div className="flex justify-between items-center border-b pb-2 mb-2">
                            <h3 className="font-semibold">Compression Settings</h3>
                            <button onClick={() => { setImageSrc(null); setCompressedImage(null); setOriginalFile(null); }} className="text-xs text-red-500 hover:underline">Remove</button>
                        </div>

                        <div className="space-y-2 text-sm text-muted-foreground pb-2 border-b mb-4">
                            Original Size: {originalFile ? (originalFile.size / 1024).toFixed(2) : 0} KB
                        </div>

                        <div className="space-y-3">
                            <div className="flex justify-between text-sm font-medium">
                                <label>Quality</label>
                                <span>{Math.round(quality * 100)}%</span>
                            </div>
                            <input
                                type="range"
                                min="0.1" max="1" step="0.05"
                                value={quality}
                                onChange={e => setQuality(parseFloat(e.target.value))}
                                className="w-full accent-primary"
                            />

                            <p className="text-xs text-muted-foreground mt-2">Lower quality = smaller file size but more visual artifacts. Output will be JPEG.</p>

                            <button onClick={handleCompress} className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors mt-6">
                                <Minimize className="h-4 w-4" /> Compress Image
                            </button>
                        </div>
                    </div>

                    <div className="lg:col-span-2 space-y-4">
                        {compressedImage ? (
                            <div className="bg-card border rounded-xl p-4 space-y-4">
                                <div className="flex justify-between items-center bg-green-500/10 text-green-600 p-3 rounded-md mb-4 border border-green-500/20">
                                    <div>
                                        <span className="font-bold">Success!</span> New size: {(compressedSize / 1024).toFixed(2)} KB
                                        {originalFile && (
                                            <span className="ml-2 text-sm">
                                                (-{Math.round((1 - (compressedSize / originalFile.size)) * 100)}%)
                                            </span>
                                        )}
                                    </div>
                                    <a href={compressedImage} download="compressed-image.jpg" className="flex items-center gap-2 px-4 py-1.5 bg-green-500 text-white rounded-md text-sm font-medium hover:bg-green-600">
                                        <Download className="h-4 w-4" /> Download
                                    </a>
                                </div>
                                <div className="border bg-muted/20 rounded-lg overflow-hidden flex justify-center p-4">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={compressedImage} alt="Compressed" className="max-w-full max-h-[500px] object-contain" />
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
