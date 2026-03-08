"use client";

import { useState, useEffect, useRef } from "react";
import type { ToolInfo } from "@/lib/store";
import Papa from "papaparse";
import { Download } from "lucide-react";
import Chart from 'chart.js/auto'; // Auto imports all controllers and scales

export default function ChartGenerator({ toolInfo }: { toolInfo: ToolInfo }) {
    const [csvInput, setCsvInput] = useState("Month,Sales,Expenses\nJan,400,240\nFeb,300,139\nMar,200,980\nApr,278,390\nMay,189,480\nJun,239,380");
    const [chartType, setChartType] = useState<"bar" | "line" | "pie" | "doughnut">("bar");
    const [title, setTitle] = useState("Monthly Financials");

    const [error, setError] = useState<string | null>(null);
    const chartRef = useRef<HTMLCanvasElement>(null);
    const chartInstance = useRef<Chart | null>(null);

    const generateChart = () => {
        if (!csvInput.trim() || !chartRef.current) return;

        Papa.parse(csvInput, {
            header: true,
            skipEmptyLines: true,
            complete: (results) => {
                if (results.errors.length > 0) {
                    setError("CSV Parsing Error: " + results.errors[0].message);
                    return;
                }

                if (results.data.length < 1) {
                    setError("Need at least 1 row of data.");
                    return;
                }

                setError(null);
                const data = results.data as any[];

                // Assume 1st column is labels, rest are datasets
                const headers = Object.keys(data[0]);
                if (headers.length < 2) {
                    setError("CSV must have at least 2 columns (Label, Value)");
                    return;
                }

                const labelKey = headers[0];
                const labels = data.map(row => row[labelKey]);

                const datasets = headers.slice(1).map((h, i) => {
                    const colors = [
                        'rgba(59, 130, 246, 0.8)', // blue
                        'rgba(16, 185, 129, 0.8)', // green
                        'rgba(244, 63, 94, 0.8)',  // rose
                        'rgba(245, 158, 11, 0.8)', // amber
                        'rgba(139, 92, 246, 0.8)'  // violet
                    ];

                    const borderColor = colors[i % colors.length].replace('0.8', '1');
                    const bgColor = chartType === 'pie' || chartType === 'doughnut'
                        ? colors // For pie/doughnut, use array of colors for the segments
                        : colors[i % colors.length];

                    return {
                        label: h,
                        data: data.map(row => parseFloat(row[h]) || 0),
                        backgroundColor: bgColor,
                        borderColor: chartType === 'pie' || chartType === 'doughnut' ? '#ffffff' : borderColor,
                        borderWidth: 1,
                        tension: 0.3 // Smooth curves for lines
                    };
                });

                if (chartInstance.current) {
                    chartInstance.current.destroy();
                }

                if (!chartRef.current) return;
                const ctx = chartRef.current.getContext('2d');
                if (!ctx) return;

                chartInstance.current = new Chart(ctx, {
                    type: chartType,
                    data: {
                        labels: labels,
                        datasets: datasets
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            title: {
                                display: !!title,
                                text: title,
                                font: { size: 16 }
                            },
                            legend: {
                                position: 'top',
                            }
                        }
                    }
                });
            }
        });
    };

    // Auto-generate heavily debounced or when dependencies change
    useEffect(() => {
        const timer = setTimeout(() => {
            generateChart();
        }, 300);
        return () => clearTimeout(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [csvInput, chartType, title]);

    const downloadChart = () => {
        if (!chartRef.current) return;
        const url = chartRef.current.toDataURL('image/png');
        const link = document.createElement('a');
        link.download = `${title || 'chart'}.png`;
        link.href = url;
        link.click();
    };

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                <div className="lg:col-span-1 space-y-4">
                    <div className="bg-card border rounded-xl p-4 space-y-4">
                        <h3 className="font-semibold pb-2 border-b">Chart Settings</h3>

                        <div className="space-y-3">
                            <label className="text-sm font-medium">Chart Type</label>
                            <select
                                value={chartType}
                                onChange={e => setChartType(e.target.value as any)}
                                className="w-full bg-background border px-3 py-2 rounded-md focus-visible:outline-none focus-visible:ring-2 ring-ring text-sm"
                            >
                                <option value="bar">Bar Chart</option>
                                <option value="line">Line Chart</option>
                                <option value="pie">Pie Chart</option>
                                <option value="doughnut">Doughnut Chart</option>
                            </select>

                            <label className="text-sm font-medium block pt-2">Chart Title</label>
                            <input
                                type="text"
                                value={title}
                                onChange={e => setTitle(e.target.value)}
                                placeholder="E.g., Monthly Sales"
                                className="w-full bg-background border px-3 py-2 rounded-md focus-visible:outline-none focus-visible:ring-2 ring-ring text-sm"
                            />

                            <button onClick={downloadChart} className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground rounded-md font-medium hover:bg-secondary/80 transition-colors mt-6">
                                <Download className="h-4 w-4" /> Export as PNG
                            </button>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-3 space-y-4">
                    <div className="space-y-2 flex flex-col">
                        <label className="text-sm font-medium">CSV Data (Header required)</label>
                        <p className="text-xs text-muted-foreground pb-1">First column is used for X-Axis labels. Remaining columns map to datasets.</p>
                        <textarea
                            value={csvInput}
                            onChange={e => setCsvInput(e.target.value)}
                            className="w-full h-40 bg-card border rounded-xl p-4 font-mono text-sm resize-y focus-visible:outline-none focus-visible:ring-2 ring-ring"
                        />
                    </div>

                    {error && (
                        <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-md text-red-500 text-sm">
                            {error}
                        </div>
                    )}

                    <div className="bg-card border rounded-xl p-4 min-h-[400px] flex items-center justify-center relative">
                        {/* Canvas wrapper for Chart.js responsiveness */}
                        <div className="absolute inset-0 p-4 pb-8">
                            <canvas ref={chartRef}></canvas>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
