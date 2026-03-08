"use client";

import { useState, useRef } from "react";
import type { ToolInfo } from "@/lib/store";
import { Upload, Download, RotateCw, RotateCcw, FlipHorizontal, FlipVertical } from "lucide-react";

export default function RotateFlipImage({ toolInfo }: { toolInfo: ToolInfo }) {
    const [imageSrc, setImageSrc] = useState<string | null>(null);
    const [originalName, setOriginalName] = useState("");

    const [rotation, setRotation] = useState(0); // in degrees
    const [flipH, setFlipH] = useState(false);
    const [flipV, setFlipV] = useState(false);

    const [resultImage, setResultImage] = useState<string | null>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setOriginalName(file.name);
        setRotation(0);
        setFlipH(false);
        setFlipV(false);

        const reader = new FileReader();
        reader.onload = (event) => {
            setImageSrc(event.target?.result as string);
            setResultImage(null);
        };
        reader.readAsDataURL(file);
    };

    const applyTransformations = () => {
        if (!imageSrc || !canvasRef.current) return;
        const img = new Image();
        img.onload = () => {
            const canvas = canvasRef.current!;
            const ctx = canvas.getContext('2d');
            if (!ctx) return;

            // Calculate new canvas dimensions
            const pRot = (rotation % 360 + 360) % 360;
            const isVertical = pRot === 90 || pRot === 270;

            canvas.width = isVertical ? img.height : img.width;
            canvas.height = isVertical ? img.width : img.height;

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.save();

            // Move origin to center
            ctx.translate(canvas.width / 2, canvas.height / 2);

            // Apply rotation
            ctx.rotate((rotation * Math.PI) / 180);

            // Apply flip
            ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1);

            // Draw image centered
            ctx.drawImage(img, -img.width / 2, -img.height / 2);

            ctx.restore();
            setResultImage(canvas.toDataURL("image/png"));
        };
        img.src = imageSrc;
    };

    return (
        <div className="space-y-6">
            {!imageSrc ? (
                <div className="border-2 border-dashed rounded-xl p-12 text-center flex flex-col items-center justify-center bg-card hover:bg-card/80 transition-colors cursor-pointer relative">
                    <input type="file" accept="image/*" onChange={handleFile} className="absolute inset-0 opacity-0 cursor-pointer" />
                    <Upload className="h-10 w-10 text-muted-foreground mb-4" />
                    <h3 className="font-medium text-lg">Upload Image to Rotate</h3>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-1 space-y-4 bg-card border rounded-xl p-4 h-fit">
                        <div className="flex justify-between items-center border-b pb-2 mb-2">
                            <h3 className="font-semibold">Transformations</h3>
                            <button onClick={() => { setImageSrc(null); setResultImage(null); }} className="text-xs text-red-500 hover:underline">Remove</button>
                        </div>

                        <div className="grid grid-cols-2 gap-2 pb-4 border-b">
                            <button onClick={() => setRotation(r => r - 90)} className="flex flex-col items-center justify-center p-3 border rounded-md hover:bg-muted text-sm gap-2">
                                <RotateCcw className="h-4 w-4" /> Left 90°
                            </button>
                            <button onClick={() => setRotation(r => r + 90)} className="flex flex-col items-center justify-center p-3 border rounded-md hover:bg-muted text-sm gap-2">
                                <RotateCw className="h-4 w-4" /> Right 90°
                            </button>
                            <button onClick={() => setFlipH(!flipH)} className={`flex flex-col items-center justify-center p-3 border rounded-md hover:bg-muted text-sm gap-2 ${flipH ? 'bg-primary/10 border-primary/30' : ''}`}>
                                <FlipHorizontal className="h-4 w-4" /> Flip Horiz
                            </button>
                            <button onClick={() => setFlipV(!flipV)} className={`flex flex-col items-center justify-center p-3 border rounded-md hover:bg-muted text-sm gap-2 ${flipV ? 'bg-primary/10 border-primary/30' : ''}`}>
                                <FlipVertical className="h-4 w-4" /> Flip Vert
                            </button>
                        </div>

                        <div className="text-xs text-muted-foreground space-y-1">
                            <p>Current Rotation: {rotation % 360}°</p>
                            <p>Horizontal Flip: {flipH ? "Yes" : "No"}</p>
                            <p>Vertical Flip: {flipV ? "Yes" : "No"}</p>
                        </div>

                        <button onClick={applyTransformations} className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors mt-6">
                            Apply & Render
                        </button>
                    </div>

                    <div className="lg:col-span-2 space-y-4">
                        {resultImage ? (
                            <div className="bg-card border rounded-xl p-4 space-y-4">
                                <div className="flex justify-between items-center">
                                    <h3 className="font-semibold">Transformed Image</h3>
                                    <a href={resultImage} download={`transformed-${originalName}.png`} className="flex items-center gap-2 px-4 py-1.5 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90">
                                        <Download className="h-4 w-4" /> Download
                                    </a>
                                </div>
                                <div className="border bg-muted/20 rounded-lg overflow-hidden flex justify-center p-4">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={resultImage} alt="Transformed" className="max-w-full max-h-[500px] object-contain" />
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
