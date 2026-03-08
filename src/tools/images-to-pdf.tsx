"use client";

import { useState } from "react";
import type { ToolInfo } from "@/lib/store";
import { Upload, Download, Copy, ImagePlus } from "lucide-react";
import { PDFDocument } from 'pdf-lib';

export default function ImagesToPdf({ toolInfo }: { toolInfo: ToolInfo }) {
    const [images, setImages] = useState<{ url: string; buffer: ArrayBuffer; name: string }[]>([]);
    const [resultUrl, setResultUrl] = useState<string | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);

    const handleFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files) return;

        const newImages: { url: string; buffer: ArrayBuffer; name: string }[] = [];
        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            const buffer = await file.arrayBuffer();
            // Create a blob URL to preview it
            const blobUrl = URL.createObjectURL(file);
            newImages.push({ url: blobUrl, buffer, name: file.name });
        }

        setImages(prev => [...prev, ...newImages]);
        setResultUrl(null);
    };

    const handleCreatePdf = async () => {
        if (images.length === 0) return;
        setIsGenerating(true);

        try {
            const pdfDoc = await PDFDocument.create();

            for (const img of images) {
                let imageElement;

                // Determine format
                const lowerName = img.name.toLowerCase();
                if (lowerName.endsWith('.png')) {
                    imageElement = await pdfDoc.embedPng(img.buffer);
                } else if (lowerName.endsWith('.jpg') || lowerName.endsWith('.jpeg')) {
                    imageElement = await pdfDoc.embedJpg(img.buffer);
                } else {
                    // pdf-lib only natively supports PNG and JPG out of the box in simple usage.
                    alert(`Unsupported native format for ${img.name}. Skipping. Must be standard PNG or JPG.`);
                    continue;
                }

                const dims = imageElement.scale(1); // Full size
                const page = pdfDoc.addPage([dims.width, dims.height]);
                page.drawImage(imageElement, {
                    x: 0,
                    y: 0,
                    width: dims.width,
                    height: dims.height,
                });
            }

            const pdfBytes = await pdfDoc.save();
            const blob = new Blob([pdfBytes as any], { type: 'application/pdf' });
            setResultUrl(URL.createObjectURL(blob));
        } catch (error) {
            console.error("Failed to generate PDF:", error);
            alert("Failed to wrap images into PDF. Make sure they are standard JPEGs or PNGs.");
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-4">
                    <div className="bg-card border rounded-xl p-6 relative flex flex-col items-center justify-center text-center cursor-pointer hover:bg-muted/50 transition-colors border-dashed border-2">
                        <input multiple type="file" accept="image/png, image/jpeg" onChange={handleFiles} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                        <Upload className="w-10 h-10 mb-4 text-muted-foreground" />
                        <h3 className="font-semibold text-lg">Add PNG/JPG Images</h3>
                        <p className="text-sm text-muted-foreground mt-1">Select multiple images to combine sequentially into a PDF.</p>
                    </div>

                    {images.length > 0 && (
                        <div className="bg-card border rounded-xl p-4 space-y-4">
                            <h4 className="font-medium text-sm text-muted-foreground">Selected Images ({images.length})</h4>
                            <div className="flex gap-4 overflow-x-auto pb-2">
                                {images.map((img, i) => (
                                    <div key={i} className="flex-shrink-0 relative group">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={img.url} alt="thumbnail" className="h-20 w-20 object-cover rounded-md border" />
                                        <button
                                            onClick={() => setImages(images.filter((_, idx) => idx !== i))}
                                            className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                                        >×</button>
                                    </div>
                                ))}
                            </div>

                            <button
                                onClick={handleCreatePdf}
                                disabled={isGenerating}
                                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors"
                            >
                                <ImagePlus className="h-5 w-5" />
                                {isGenerating ? "Compiling PDF..." : "Generate PDF"}
                            </button>
                        </div>
                    )}
                </div>

                <div className="space-y-4">
                    <div className="bg-card border rounded-xl p-6 h-full min-h-[300px] flex flex-col">
                        <h3 className="font-semibold mb-6 flex items-center gap-2 border-b pb-4">
                            Result
                        </h3>

                        {!resultUrl ? (
                            <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground text-center">
                                <p>Creates a multi-page PDF where each page perfectly fits one of your images.</p>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center flex-1 gap-6">
                                <div className="p-6 bg-green-500/10 border border-green-500/20 rounded-xl text-center w-full">
                                    <h4 className="font-bold text-green-600 mb-4">PDF Generated Successfully!</h4>
                                    <a
                                        href={resultUrl}
                                        download="generated-images.pdf"
                                        className="inline-flex items-center gap-2 px-6 py-2 bg-green-600 text-white rounded-md text-sm font-medium hover:bg-green-700 transition-colors shadow-sm"
                                    >
                                        <Download className="h-4 w-4" /> Download PDF
                                    </a>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
