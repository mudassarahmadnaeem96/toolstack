"use client";

import { useState, useEffect } from "react";
import type { ToolInfo } from "@/lib/store";
import { Upload, Download, RefreshCw } from "lucide-react";

export default function PdfToImages({ toolInfo }: { toolInfo: ToolInfo }) {
    const [fileBuffer, setFileBuffer] = useState<ArrayBuffer | null>(null);
    const [fileName, setFileName] = useState("");
    const [images, setImages] = useState<string[]>([]);
    const [isConverting, setIsConverting] = useState(false);
    const [pdfjsLoaded, setPdfjsLoaded] = useState(false);

    useEffect(() => {
        // Dynamically load pdf.js from CDN to rasterize PDFs client-side
        if (typeof window !== "undefined" && !(window as any).pdfjsLib) {
            const script = document.createElement("script");
            script.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
            script.async = true;
            script.onload = () => {
                const pdfjsLib = (window as any).pdfjsLib;
                pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
                setPdfjsLoaded(true);
            };
            document.body.appendChild(script);

            return () => {
                document.body.removeChild(script);
            };
        } else if ((window as any).pdfjsLib) {
            setPdfjsLoaded(true);
        }
    }, []);

    const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setFileName(file.name.replace('.pdf', ''));
        const buffer = await file.arrayBuffer();
        setFileBuffer(buffer);
        setImages([]);
    };

    const convertToImages = async () => {
        if (!fileBuffer || !pdfjsLoaded) return;
        setIsConverting(true);
        setImages([]);

        try {
            const pdfjsLib = (window as any).pdfjsLib;
            const loadingTask = pdfjsLib.getDocument({ data: fileBuffer });
            const pdf = await loadingTask.promise;

            const extractedImages: string[] = [];

            for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
                const page = await pdf.getPage(pageNum);
                const viewport = page.getViewport({ scale: 2.0 }); // High-res scale

                const canvas = document.createElement("canvas");
                const context = canvas.getContext("2d");

                if (!context) continue;
                canvas.height = viewport.height;
                canvas.width = viewport.width;

                const renderContext = {
                    canvasContext: context,
                    viewport: viewport
                };

                await page.render(renderContext).promise;
                extractedImages.push(canvas.toDataURL("image/png"));
            }

            setImages(extractedImages);
        } catch (error) {
            console.error("Failed to rasterize PDF:", error);
            alert("Could not convert PDF. It might be corrupted or protected.");
        } finally {
            setIsConverting(false);
        }
    };

    return (
        <div className="space-y-6">
            {!fileBuffer ? (
                <div className="border-2 border-dashed rounded-xl p-12 text-center flex flex-col items-center justify-center bg-card hover:bg-card/80 transition-colors relative">
                    <input type="file" accept="application/pdf" onChange={handleFile} className="absolute inset-0 opacity-0 cursor-pointer" />
                    <Upload className="h-10 w-10 text-muted-foreground mb-4" />
                    <h3 className="font-medium text-lg">Upload PDF to Rasterize</h3>
                    {!pdfjsLoaded && <p className="text-sm text-yellow-500 mt-2">Loading rendering engine...</p>}
                </div>
            ) : (
                <div className="space-y-6">
                    <div className="bg-card border rounded-xl p-6 flex flex-col md:flex-row justify-between items-center gap-4">
                        <div>
                            <h3 className="font-semibold text-lg">{fileName}.pdf</h3>
                            <p className="text-sm text-muted-foreground">Extract every page into high-quality PNGs.</p>
                        </div>

                        <div className="flex gap-4">
                            <button onClick={() => { setFileBuffer(null); setImages([]); }} className="text-sm text-red-500 hover:underline px-4">Remove</button>
                            <button
                                onClick={convertToImages}
                                disabled={isConverting || !pdfjsLoaded}
                                className="flex items-center gap-2 px-6 py-2 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
                            >
                                <RefreshCw className={`h-4 w-4 ${isConverting ? 'animate-spin' : ''}`} />
                                {isConverting ? "Converting..." : "Convert completely"}
                            </button>
                        </div>
                    </div>

                    {images.length > 0 && (
                        <div className="bg-card border rounded-xl p-6">
                            <div className="flex justify-between items-center border-b pb-4 mb-6">
                                <h3 className="font-semibold">{images.length} Pages Extracted</h3>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
                                {images.map((img, i) => (
                                    <div key={i} className="border rounded-lg overflow-hidden bg-muted/20 flex flex-col group">
                                        <div className="flex-1 p-4 flex items-center justify-center min-h-[200px]">
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img src={img} alt={`Page ${i + 1}`} className="max-w-full max-h-48 object-contain drop-shadow-md" />
                                        </div>
                                        <div className="bg-background p-3 border-t flex justify-between items-center relative">
                                            <span className="text-sm font-medium">Page {i + 1}</span>
                                            <a
                                                href={img}
                                                download={`${fileName}-page-${i + 1}.png`}
                                                className="opacity-0 group-hover:opacity-100 absolute right-3 bg-secondary text-secondary-foreground p-1.5 rounded-md hover:bg-secondary/80 transition-all shadow-sm"
                                            >
                                                <Download className="h-4 w-4" />
                                            </a>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
