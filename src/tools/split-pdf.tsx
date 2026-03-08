"use client";

import { useState } from "react";
import type { ToolInfo } from "@/lib/store";
import { Upload, Download, FileMinus } from "lucide-react";
import { PDFDocument } from 'pdf-lib';

export default function SplitPdf({ toolInfo }: { toolInfo: ToolInfo }) {
    const [fileBuffer, setFileBuffer] = useState<ArrayBuffer | null>(null);
    const [fileName, setFileName] = useState("");
    const [pageCount, setPageCount] = useState(0);

    const [splitRange, setSplitRange] = useState("1-3");
    const [splitResultUrl, setSplitResultUrl] = useState<string | null>(null);
    const [isSplitting, setIsSplitting] = useState(false);

    const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setFileName(file.name.replace('.pdf', ''));
        const buffer = await file.arrayBuffer();

        try {
            const pdf = await PDFDocument.load(buffer);
            setPageCount(pdf.getPageCount());
            setFileBuffer(buffer);
            setSplitResultUrl(null);
            setSplitRange(`1-${pdf.getPageCount()}`);
        } catch {
            alert("Could not load PDF. It might be encrypted or corrupted.");
        }
    };

    const handleSplit = async () => {
        if (!fileBuffer || !splitRange) return;
        setIsSplitting(true);

        try {
            const parts = splitRange.split('-').map(n => parseInt(n.trim(), 10));
            const startStr = parts[0];
            const endStr = parts[1];

            if (isNaN(startStr) || startStr < 1 || startStr > pageCount) throw new Error("Invalid start page");

            const startPage = startStr - 1; // 0-indexed
            let endPage = startPage;

            if (parts.length === 2 && !isNaN(endStr) && endStr >= startStr && endStr <= pageCount) {
                endPage = endStr - 1; // 0-indexed
            }

            const originalPdf = await PDFDocument.load(fileBuffer);
            const newPdf = await PDFDocument.create();

            // Loop from startPage to endPage
            const indicesToExtract = [];
            for (let i = startPage; i <= endPage; i++) {
                indicesToExtract.push(i);
            }

            const copiedPages = await newPdf.copyPages(originalPdf, indicesToExtract);
            copiedPages.forEach(p => newPdf.addPage(p));

            const pdfBytes = await newPdf.save();
            const blob = new Blob([pdfBytes as any], { type: 'application/pdf' });
            setSplitResultUrl(URL.createObjectURL(blob));

        } catch (error) {
            console.error(error);
            alert("Invalid range or failed to split PDF. Example format: '1-3' or simply '4'.");
        } finally {
            setIsSplitting(false);
        }
    };

    return (
        <div className="space-y-6">
            {!fileBuffer ? (
                <div className="border-2 border-dashed rounded-xl p-12 text-center flex flex-col items-center justify-center bg-card hover:bg-card/80 transition-colors cursor-pointer relative">
                    <input type="file" accept="application/pdf" onChange={handleFile} className="absolute inset-0 opacity-0 cursor-pointer" />
                    <Upload className="h-10 w-10 text-muted-foreground mb-4" />
                    <h3 className="font-medium text-lg">Upload PDF to Split</h3>
                    <p className="text-sm text-muted-foreground mt-1">Fast and secure local splitting</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="space-y-4 bg-card border rounded-xl p-6 h-fit">
                        <div className="flex justify-between items-center border-b pb-4 mb-4">
                            <div>
                                <h3 className="font-semibold text-lg">{fileName}.pdf</h3>
                                <p className="text-sm text-muted-foreground">{pageCount} total pages</p>
                            </div>
                            <button onClick={() => { setFileBuffer(null); setSplitResultUrl(null); }} className="text-xs text-red-500 hover:underline">Remove</button>
                        </div>

                        <div className="space-y-3">
                            <label className="text-sm font-medium">Page Range to Extract</label>
                            <input
                                type="text"
                                value={splitRange}
                                onChange={e => setSplitRange(e.target.value)}
                                placeholder="e.g. 1-4 or 5"
                                className="w-full bg-background border px-3 py-2 rounded-md focus-visible:outline-none focus-visible:ring-2 ring-ring font-mono"
                            />
                            <p className="text-xs text-muted-foreground">Supported format: <code>start-end</code> (e.g., <code>1-3</code> extracted as a single file) or single page (e.g., <code>4</code>).</p>

                            <button
                                onClick={handleSplit}
                                disabled={isSplitting}
                                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors mt-6 disabled:opacity-50"
                            >
                                <FileMinus className="h-5 w-5" />
                                {isSplitting ? "Processing..." : "Extract Range"}
                            </button>
                        </div>
                    </div>

                    <div className="bg-card border rounded-xl p-6 h-full min-h-[300px] flex flex-col">
                        <h3 className="font-semibold mb-6 flex items-center gap-2 border-b pb-4">
                            Result
                        </h3>

                        {!splitResultUrl ? (
                            <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground text-center">
                                <p>Extract a specific subset of pages into a newly created PDF.</p>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center flex-1 gap-4">
                                <div className="p-6 bg-green-500/10 border border-green-500/20 rounded-xl text-center w-full">
                                    <h4 className="font-bold text-green-600 mb-4">Extracted PDF Ready</h4>
                                    <a
                                        href={splitResultUrl}
                                        download={`${fileName}-split.pdf`}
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
