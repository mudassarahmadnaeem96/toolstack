"use client";

import { useState } from "react";
import type { ToolInfo } from "@/lib/store";
import { Upload, Download, FilePlus, Trash2 } from "lucide-react";
import { PDFDocument } from 'pdf-lib';

export default function MergePdf({ toolInfo }: { toolInfo: ToolInfo }) {
    const [files, setFiles] = useState<{ name: string; buffer: ArrayBuffer }[]>([]);
    const [mergedPdfUrl, setMergedPdfUrl] = useState<string | null>(null);
    const [isMerging, setIsMerging] = useState(false);

    const handleFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const selected = e.target.files;
        if (!selected) return;

        const newFiles: { name: string; buffer: ArrayBuffer }[] = [];
        for (let i = 0; i < selected.length; i++) {
            const file = selected[i];
            const buffer = await file.arrayBuffer();
            newFiles.push({ name: file.name, buffer });
        }

        setFiles(prev => [...prev, ...newFiles]);
        setMergedPdfUrl(null);
    };

    const removeFile = (index: number) => {
        setFiles(prev => prev.filter((_, i) => i !== index));
        setMergedPdfUrl(null);
    };

    const handleMerge = async () => {
        if (files.length < 2) return;
        setIsMerging(true);

        try {
            const mergedPdf = await PDFDocument.create();

            for (const file of files) {
                const pdf = await PDFDocument.load(file.buffer);
                const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
                copiedPages.forEach((page) => mergedPdf.addPage(page));
            }

            const pdfBytes = await mergedPdf.save();
            const blob = new Blob([pdfBytes as any], { type: 'application/pdf' });
            const url = URL.createObjectURL(blob);
            setMergedPdfUrl(url);
        } catch (error) {
            console.error("Failed to merge PDFs:", error);
            alert("Failed to merge the PDF files. Please ensure they are valid PDF documents.");
        } finally {
            setIsMerging(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-4">
                    <div className="bg-card border rounded-xl p-6 relative flex flex-col items-center justify-center text-center cursor-pointer hover:bg-muted/50 transition-colors border-dashed border-2">
                        <input multiple type="file" accept="application/pdf" onChange={handleFiles} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                        <Upload className="w-10 h-10 mb-4 text-muted-foreground" />
                        <h3 className="font-semibold text-lg">Add PDF Files</h3>
                        <p className="text-sm text-muted-foreground mt-1">Select multiple files, or select one by one.</p>
                    </div>

                    {files.length > 0 && (
                        <div className="bg-card border rounded-xl p-4 space-y-2">
                            <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wider mb-4">Files to merge ({files.length})</h4>
                            <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2">
                                {files.map((file, i) => (
                                    <div key={i} className="flex justify-between items-center p-3 bg-background border rounded-lg text-sm">
                                        <span className="truncate max-w-[80%] font-medium">{i + 1}. {file.name}</span>
                                        <button onClick={() => removeFile(i)} className="text-red-500 hover:bg-red-500/10 p-1.5 rounded-md transition-colors">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                ))}
                            </div>

                            <button
                                onClick={handleMerge}
                                disabled={files.length < 2 || isMerging}
                                className="w-full mt-4 flex items-center justify-center gap-2 px-4 py-3 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
                            >
                                <FilePlus className="h-5 w-5" />
                                {isMerging ? "Merging..." : files.length < 2 ? "Select at least 2 PDFs" : "Merge PDFs Now"}
                            </button>
                        </div>
                    )}
                </div>

                <div className="space-y-4">
                    <div className="bg-card border rounded-xl p-6 h-full min-h-[400px] flex flex-col">
                        <h3 className="font-semibold mb-6 flex items-center gap-2 border-b pb-4">
                            Merge Result
                        </h3>

                        {!mergedPdfUrl ? (
                            <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground text-center">
                                <FilePlus className="w-16 h-16 opacity-20 mb-4" />
                                <p>Combine multiple PDFs into a single file.<br />100% private and processed locally.</p>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center gap-6 justify-center flex-1">
                                <div className="p-6 bg-green-500/10 border border-green-500/20 rounded-xl text-center w-full">
                                    <h4 className="font-bold text-green-600 text-lg mb-2">Success!</h4>
                                    <p className="text-sm text-green-600/80 mb-6">Your PDFs have been combined successfully.</p>
                                    <a
                                        href={mergedPdfUrl}
                                        download="merged-document.pdf"
                                        className="inline-flex items-center gap-2 px-6 py-2 bg-green-600 text-white rounded-md text-sm font-medium hover:bg-green-700 transition-colors shadow-sm"
                                    >
                                        <Download className="h-4 w-4" /> Download Merged PDF
                                    </a>
                                </div>
                                <button onClick={() => { setFiles([]); setMergedPdfUrl(null); }} className="text-sm text-muted-foreground hover:underline">
                                    Start Over
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
