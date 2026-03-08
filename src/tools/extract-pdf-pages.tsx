"use client";

import { useState } from "react";
import type { ToolInfo } from "@/lib/store";
import { Upload, Download, FileSymlink } from "lucide-react";
import { PDFDocument } from 'pdf-lib';

export default function ExtractPdfPages({ toolInfo }: { toolInfo: ToolInfo }) {
    const [fileBuffer, setFileBuffer] = useState<ArrayBuffer | null>(null);
    const [fileName, setFileName] = useState("");
    const [pageCount, setPageCount] = useState(0);

    // Comma-separated list like "1,3,5"
    const [pagesToExtract, setPagesToExtract] = useState("1, 3");
    const [resultUrl, setResultUrl] = useState<string | null>(null);
    const [isExtracting, setIsExtracting] = useState(false);

    const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setFileName(file.name.replace('.pdf', ''));
        const buffer = await file.arrayBuffer();

        try {
            const pdf = await PDFDocument.load(buffer);
            setPageCount(pdf.getPageCount());
            setFileBuffer(buffer);
            setResultUrl(null);
            setPagesToExtract("1, 3");
        } catch {
            alert("Could not load PDF.");
        }
    };

    const handleExtract = async () => {
        if (!fileBuffer || !pagesToExtract) return;
        setIsExtracting(true);

        try {
            // Parse comma-separated list
            const pieces = pagesToExtract.split(',').map(n => parseInt(n.trim(), 10)).filter(n => !isNaN(n));
            if (pieces.length === 0) throw new Error("No valid pages");

            // Map to 0-indexed and bounds check
            const indicesToExtract = pieces.map(p => p - 1).filter(p => p >= 0 && p < pageCount);
            if (indicesToExtract.length === 0) throw new Error("No pages within valid range");

            const originalPdf = await PDFDocument.load(fileBuffer);
            const newPdf = await PDFDocument.create();

            const copiedPages = await newPdf.copyPages(originalPdf, indicesToExtract);
            copiedPages.forEach(p => newPdf.addPage(p));

            const pdfBytes = await newPdf.save();
            const blob = new Blob([pdfBytes as any], { type: 'application/pdf' });
            setResultUrl(URL.createObjectURL(blob));

        } catch (error) {
            console.error(error);
            alert("Failed to extract pages. Please enter a valid comma-separated list like: 1, 3, 5.");
        } finally {
            setIsExtracting(false);
        }
    };

    return (
        <div className="space-y-6">
            {!fileBuffer ? (
                <div className="border-2 border-dashed rounded-xl p-12 text-center flex flex-col items-center justify-center bg-card hover:bg-card/80 transition-colors cursor-pointer relative">
                    <input type="file" accept="application/pdf" onChange={handleFile} className="absolute inset-0 opacity-0 cursor-pointer" />
                    <Upload className="h-10 w-10 text-muted-foreground mb-4" />
                    <h3 className="font-medium text-lg">Upload PDF to Extract From</h3>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="space-y-4 bg-card border rounded-xl p-6 h-fit">
                        <div className="flex justify-between items-center border-b pb-4 mb-4">
                            <div>
                                <h3 className="font-semibold text-lg">{fileName}.pdf</h3>
                                <p className="text-sm text-muted-foreground">{pageCount} total pages</p>
                            </div>
                            <button onClick={() => { setFileBuffer(null); setResultUrl(null); }} className="text-xs text-red-500 hover:underline">Remove</button>
                        </div>

                        <div className="space-y-3">
                            <label className="text-sm font-medium">Pages to Extract (Comma separated)</label>
                            <input
                                type="text"
                                value={pagesToExtract}
                                onChange={e => setPagesToExtract(e.target.value)}
                                placeholder="e.g. 1, 3, 5, 10"
                                className="w-full bg-background border px-3 py-2 rounded-md focus-visible:outline-none focus-visible:ring-2 ring-ring font-mono"
                            />
                            <p className="text-xs text-muted-foreground">Pulls out precise pages by their number into a clean file.</p>

                            <button
                                onClick={handleExtract}
                                disabled={isExtracting}
                                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors mt-6"
                            >
                                <FileSymlink className="h-5 w-5" />
                                {isExtracting ? "Processing..." : "Extract Specific Pages"}
                            </button>
                        </div>
                    </div>

                    <div className="bg-card border rounded-xl p-6 h-full flex flex-col">
                        <h3 className="font-semibold mb-6 flex items-center gap-2 border-b pb-4">
                            Result
                        </h3>

                        {!resultUrl ? (
                            <div className="flex-1 flex items-center justify-center text-muted-foreground text-center">
                                <p>Extract discrete singular pages separated by commas.</p>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center flex-1">
                                <div className="p-6 bg-green-500/10 border border-green-500/20 rounded-xl text-center w-full">
                                    <h4 className="font-bold text-green-600 mb-4">Pages Extracted!</h4>
                                    <a
                                        href={resultUrl}
                                        download={`${fileName}-extracted.pdf`}
                                        className="inline-flex items-center gap-2 px-6 py-2 bg-green-600 text-white rounded-md text-sm font-medium hover:bg-green-700 transition-colors shadow-sm"
                                    >
                                        <Download className="h-4 w-4" /> Download PDF
                                    </a>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
