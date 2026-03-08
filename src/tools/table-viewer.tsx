"use client";

import { useState } from "react";
import type { ToolInfo } from "@/lib/store";
import Papa from "papaparse";

export default function TableViewer({ toolInfo }: { toolInfo: ToolInfo }) {
    const [input, setInput] = useState("");
    const [inputFormat, setInputFormat] = useState<"auto" | "csv" | "json">("auto");

    const [tableData, setTableData] = useState<any[]>([]);
    const [headers, setHeaders] = useState<string[]>([]);
    const [error, setError] = useState<string | null>(null);

    const processData = (text: string, format: string) => {
        setInput(text);
        if (!text.trim()) {
            setTableData([]);
            setHeaders([]);
            setError(null);
            return;
        }

        let parsedData: any[] | null = null;
        let detectedError = null;

        // Try JSON first if auto or json
        if (format === "auto" || format === "json") {
            try {
                const parsed = JSON.parse(text);
                if (Array.isArray(parsed)) {
                    parsedData = parsed;
                } else if (typeof parsed === "object" && parsed !== null) {
                    parsedData = [parsed];
                } else {
                    if (format === "json") detectedError = "JSON must be an object or array of objects.";
                }
            } catch (e) {
                if (format === "json") detectedError = "Invalid JSON syntax.";
            }
        }

        // Try CSV if auto and JSON failed, or if specifically csv
        if ((format === "auto" && !parsedData) || format === "csv") {
            Papa.parse(text, {
                header: true,
                skipEmptyLines: true,
                complete: (results) => {
                    if (results.errors.length > 0 && format === "csv") {
                        detectedError = "CSV Parsing Error: " + results.errors[0].message;
                    } else if (results.data.length > 0) {
                        parsedData = results.data;
                        detectedError = null; // Found successfully
                    } else {
                        if (format === "csv") detectedError = "CSV is empty or invalid.";
                    }
                }
            });
        }

        if (parsedData && parsedData.length > 0) {
            // Flatten slightly or just grab headers from first object
            const allKeys = new Set<string>();
            parsedData.forEach(row => {
                if (typeof row === 'object' && row !== null) {
                    Object.keys(row).forEach(k => allKeys.add(k));
                }
            });

            setHeaders(Array.from(allKeys));
            setTableData(parsedData);
            setError(null);
        } else {
            setHeaders([]);
            setTableData([]);
            setError(detectedError || (format === "auto" ? "Could not auto-detect valid JSON or CSV." : "Invalid format"));
        }
    };

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-1 space-y-4">
                    <div className="bg-card border rounded-xl p-4 space-y-4">
                        <h3 className="font-semibold pb-2 border-b">Data Input</h3>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Input Format</label>
                            <select
                                value={inputFormat}
                                onChange={e => {
                                    const fmt = e.target.value as any;
                                    setInputFormat(fmt);
                                    processData(input, fmt);
                                }}
                                className="w-full bg-background border px-3 py-2 rounded-md focus-visible:outline-none focus-visible:ring-2 ring-ring text-sm"
                            >
                                <option value="auto">Auto-detect (JSON or CSV)</option>
                                <option value="csv">Strict CSV</option>
                                <option value="json">Strict JSON</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-3 space-y-4">
                    <textarea
                        value={input}
                        onChange={e => processData(e.target.value, inputFormat)}
                        placeholder="Paste your CSV or JSON data here to instantly visualize it as a table..."
                        className="w-full h-32 bg-card border rounded-xl p-4 font-mono text-sm resize-y focus-visible:outline-none focus-visible:ring-2 ring-ring"
                    />

                    {error && (
                        <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-md text-red-500 text-sm">
                            {error}
                        </div>
                    )}
                </div>
            </div>

            {tableData.length > 0 && (
                <div className="bg-card border rounded-xl overflow-hidden flex flex-col">
                    <div className="bg-muted p-3 border-b flex justify-between items-center text-sm">
                        <span className="font-semibold text-muted-foreground">Generated Table View</span>
                        <span className="text-muted-foreground">{tableData.length} rows, {headers.length} columns</span>
                    </div>
                    <div className="overflow-x-auto max-h-[600px] relative">
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs uppercase bg-muted/50 sticky top-0 z-10 shadow-sm">
                                <tr>
                                    <th className="px-6 py-3 border-b border-r bg-muted font-bold text-muted-foreground w-12 text-center">#</th>
                                    {headers.map(h => (
                                        <th key={h} className="px-6 py-3 border-b border-r font-semibold whitespace-nowrap">
                                            {h}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {tableData.map((row, i) => (
                                    <tr key={i} className="border-b hover:bg-muted/30 transition-colors">
                                        <td className="px-6 py-3 border-r bg-muted/10 text-muted-foreground text-center font-mono text-xs">
                                            {i + 1}
                                        </td>
                                        {headers.map(h => (
                                            <td key={h} className="px-6 py-3 border-r max-w-xs truncate" title={typeof row[h] === 'object' ? JSON.stringify(row[h]) : String(row[h] || '')}>
                                                {typeof row[h] === 'object' ? JSON.stringify(row[h]) : String(row[h] || '')}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}
