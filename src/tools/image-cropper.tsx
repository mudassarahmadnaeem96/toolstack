"use client";

import { useState, useRef, useEffect } from "react";
import type { ToolInfo } from "@/lib/store";
import { Upload, Download, Crop, RefreshCw } from "lucide-react";

export default function ImageCropper({ toolInfo }: { toolInfo: ToolInfo }) {
    const [imageSrc, setImageSrc] = useState<string | null>(null);
    const [croppedImage, setCroppedImage] = useState<string | null>(null);

    // Physical CSS Display Size
    const [displaySize, setDisplaySize] = useState({ w: 0, h: 0 });
    // Native Image Size
    const [nativeSize, setNativeSize] = useState({ w: 0, h: 0 });

    // Crop box state (percentages logic might be safer, but let's use actual displayed pixels)
    const [crop, setCrop] = useState({ x: 50, y: 50, w: 200, h: 200 });
    const [isDragging, setIsDragging] = useState(false);
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

    const containerRef = useRef<HTMLDivElement>(null);
    const imgRef = useRef<HTMLImageElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            setImageSrc(event.target?.result as string);
            setCroppedImage(null);

            const nativeImg = new Image();
            nativeImg.onload = () => {
                setNativeSize({ w: nativeImg.width, h: nativeImg.height });
            };
            nativeImg.src = event.target?.result as string;
        };
        reader.readAsDataURL(file);
    };

    // Keep display sizing synced to actual rendered bounds
    useEffect(() => {
        if (!imgRef.current) return;
        const observer = new ResizeObserver((entries) => {
            const entry = entries[0];
            setDisplaySize({ w: entry.contentRect.width, h: entry.contentRect.height });
        });
        observer.observe(imgRef.current);
        return () => observer.disconnect();
    }, [imageSrc]);

    // Drag Logic
    const handleMouseDown = (e: React.MouseEvent) => {
        setIsDragging(true);
        setDragStart({ x: e.clientX, y: e.clientY });
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging) return;
        const dx = e.clientX - dragStart.x;
        const dy = e.clientY - dragStart.y;

        setCrop(prev => {
            let newX = prev.x + dx;
            let newY = prev.y + dy;

            // Bounds checking
            if (newX < 0) newX = 0;
            if (newY < 0) newY = 0;
            if (newX + prev.w > displaySize.w) newX = displaySize.w - prev.w;
            if (newY + prev.h > displaySize.h) newY = displaySize.h - prev.h;

            return { ...prev, x: newX, y: newY };
        });

        setDragStart({ x: e.clientX, y: e.clientY });
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    const performCrop = () => {
        if (!imageSrc || !canvasRef.current || !nativeSize.w) return;

        // Calculate crop bounds relative to native image resolution
        const scaleX = nativeSize.w / displaySize.w;
        const scaleY = nativeSize.h / displaySize.h;

        const nativeCrop = {
            x: crop.x * scaleX,
            y: crop.y * scaleY,
            w: crop.w * scaleX,
            h: crop.h * scaleY
        };

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = nativeCrop.w;
        canvas.height = nativeCrop.h;

        const img = new Image();
        img.onload = () => {
            ctx.drawImage(img, nativeCrop.x, nativeCrop.y, nativeCrop.w, nativeCrop.h, 0, 0, nativeCrop.w, nativeCrop.h);
            setCroppedImage(canvas.toDataURL("image/png"));
        };
        img.src = imageSrc;
    };

    return (
        <div className="space-y-6">
            {!imageSrc ? (
                <div className="border-2 border-dashed rounded-xl p-12 text-center flex flex-col items-center justify-center bg-card hover:bg-card/80 transition-colors cursor-pointer relative">
                    <input type="file" accept="image/*" onChange={handleFile} className="absolute inset-0 opacity-0 cursor-pointer" />
                    <Upload className="h-10 w-10 text-muted-foreground mb-4" />
                    <h3 className="font-medium text-lg">Upload Image to Crop</h3>
                </div>
            ) : (
                <div className="space-y-6">
                    <div className="flex justify-between items-center">
                        <h3 className="font-semibold text-lg">Crop Tool</h3>
                        <div className="flex gap-4">
                            <button onClick={() => { setImageSrc(null); setCroppedImage(null); }} className="text-sm text-red-500 hover:underline">
                                Start Over
                            </button>
                            <button onClick={performCrop} className="flex items-center gap-2 px-6 py-2 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors">
                                <Crop className="h-4 w-4" /> Finalize Crop
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div
                            className="bg-muted/20 border rounded-xl p-4 overflow-hidden flex justify-center items-center relative select-none"
                            onMouseMove={handleMouseMove}
                            onMouseUp={handleMouseUp}
                            onMouseLeave={handleMouseUp}
                        >
                            <div className="relative inline-block" ref={containerRef}>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    ref={imgRef}
                                    src={imageSrc}
                                    alt="Crop Workspace"
                                    className="max-w-full max-h-[500px] object-contain block pointer-events-none"
                                />

                                <div
                                    className="absolute border-2 border-primary bg-primary/20 cursor-move"
                                    style={{
                                        left: crop.x,
                                        top: crop.y,
                                        width: crop.w,
                                        height: crop.h,
                                        touchAction: 'none'
                                    }}
                                    onMouseDown={handleMouseDown}
                                >
                                    <div className="absolute top-0 left-0 w-2 h-2 bg-primary -ml-1 -mt-1" />
                                    <div className="absolute top-0 right-0 w-2 h-2 bg-primary -mr-1 -mt-1" />
                                    <div className="absolute bottom-0 left-0 w-2 h-2 bg-primary -ml-1 -mb-1" />
                                    <div className="absolute bottom-0 right-0 w-2 h-2 bg-primary -mr-1 -mb-1" />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            {croppedImage ? (
                                <div className="bg-card border rounded-xl p-4 space-y-4 h-full flex flex-col">
                                    <div className="flex justify-between items-center border-b pb-4">
                                        <h3 className="font-semibold">Cropped Image</h3>
                                        <a href={croppedImage} download="cropped-image.png" className="flex items-center gap-2 px-4 py-1.5 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90">
                                            <Download className="h-4 w-4" /> Download
                                        </a>
                                    </div>
                                    <div className="flex-1 border bg-muted/20 rounded-lg flex justify-center items-center p-4 min-h-[300px] overflow-hidden">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={croppedImage} alt="Cropped Result" className="max-w-full max-h-[400px] object-contain shadow-sm" />
                                    </div>
                                </div>
                            ) : (
                                <div className="h-full border-2 border-dashed rounded-xl flex items-center justify-center text-muted-foreground bg-card/50">
                                    <div className="text-center space-y-2">
                                        <Crop className="h-12 w-12 mx-auto opacity-20" />
                                        <p>Drag the crop box and click &quot;Finalize Crop&quot;</p>
                                    </div>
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
