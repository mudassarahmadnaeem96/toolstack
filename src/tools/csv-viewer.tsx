"use client";

import { useState } from "react";
import type { ToolInfo } from "@/lib/store";
import Papa from "papaparse";

export default function CsvViewer({ toolInfo }: { toolInfo: ToolInfo }) {
    const [csvData, setCsvData] = useState<any[]>([]);
    const [headers, setHeaders] = useState<string[]>([]);
    const [error, setError] = useState<string | null>(null);

    const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            complete: (results) => {
                if (results.errors.length > 0) {
                    setError("Error parsing CSV: " + results.errors[0].message);
                    return;
                }

                if (results.data.length > 0) {
                    setHeaders(Object.keys(results.data[0] as object));
                    setCsvData(results.data);
                    setError(null);
                } else {
                    setError("The CSV file is empty.");
                }
            },
            error: (err) => {
                setError(err.message);
            }
        });
    };

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-card border rounded-xl p-6">
                    <h3 className="font-semibold mb-4">Upload CSV File</h3>
                    <input
                        type="file"
                        accept=".csv"
                        onChange={handleFile}
                        className="w-full text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90 cursor-pointer"
                    />
                    {error && <p className="text-red-500 text-sm mt-3">{error}</p>}
                </div>

                <div className="bg-card border rounded-xl p-6 flex flex-col justify-center">
                    <h3 className="font-semibold text-muted-foreground mb-1">Dataset Info</h3>
                    <p className="text-2xl font-bold">{csvData.length} <span className="text-base font-normal text-muted-foreground">Records</span></p>
                    <p className="text-sm text-muted-foreground">{headers.length} Columns</p>
                </div>
            </div>

            {csvData.length > 0 && (
                <div className="bg-card border rounded-xl overflow-hidden">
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
                                {csvData.map((row, i) => (
                                    <tr key={i} className="border-b hover:bg-muted/30 transition-colors">
                                        <td className="px-6 py-3 border-r bg-muted/10 text-muted-foreground text-center font-mono text-xs">
                                            {i + 1}
                                        </td>
                                        {headers.map(h => (
                                            <td key={h} className="px-6 py-3 border-r max-w-xs truncate" title={row[h]}>
                                                {row[h]}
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
